#!/usr/bin/env python3
"""Validate the expert team: .claude/agents/*.md and .claude/skills/*/SKILL.md.

Usage (from the project root): python3 .claude/skills/team-validation/scripts/validate_team.py
Exit code 0 if there are no errors. Standard library only (PyYAML used if installed).
"""
import json
import os
import re
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", ".."))
AGENTS_DIR = os.path.join(ROOT, ".claude", "agents")
SKILLS_DIR = os.path.join(ROOT, ".claude", "skills")
ROUTING = os.path.join(SKILLS_DIR, "expert-routing", "SKILL.md")
NON_ROUTED = {"expert-orchestrator", "team-architect"}
COLORS = {"red", "blue", "green", "yellow", "purple", "orange", "pink", "cyan"}
NAME_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
MODELS = {"opus", "sonnet", "haiku", "fable", "inherit"}
KNOWLEDGE_DIR = os.path.join(ROOT, "knowledge")
FIRST_RE = re.compile(r"\*\*Name:\*\* ([^.\n]+)\.")

errors, warnings = [], []


def err(msg):
    errors.append(msg)


def warn(msg):
    warnings.append(msg)


def parse_yaml(text):
    try:
        import yaml  # type: ignore
        data = yaml.safe_load(text)
        return data if isinstance(data, dict) else None
    except ImportError:
        pass
    except Exception:
        return None
    # Minimal fallback: scalars, quoted strings, "- item" lists, one level of nested maps.
    data, key = {}, None
    for line in text.splitlines():
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        if line.startswith("  - ") and key:
            if not isinstance(data.get(key), list):
                data[key] = []
            data[key].append(line[4:].strip())
        elif line.startswith("  ") and key:
            k, _, v = line.strip().partition(":")
            if not isinstance(data.get(key), dict):
                data[key] = {}
            data[key][k.strip()] = v.strip()
        else:
            k, sep, v = line.partition(":")
            if not sep:
                return None
            key, v = k.strip(), v.strip()
            if v.startswith('"'):
                try:
                    v = json.loads(v)
                except ValueError:
                    return None
            data[key] = v if v != "" else None
    return data


def read_frontmatter(path):
    text = open(path, encoding="utf-8").read()
    if not text.startswith("---\n"):
        return None, text
    end = text.find("\n---", 4)
    if end == -1:
        return None, text
    return parse_yaml(text[4:end]), text[end + 4:]


def as_list(v):
    if v is None:
        return []
    if isinstance(v, list):
        return [str(x).strip() for x in v]
    return [x.strip() for x in re.split(r"[,\s]+", str(v)) if x.strip()]


def truthy(v):
    return str(v).strip().lower() in {"true", "yes", "on", "1"}


# ---- skills ----
skills = {}
if not os.path.isdir(SKILLS_DIR):
    err(f"missing {SKILLS_DIR}")
else:
    for d in sorted(os.listdir(SKILLS_DIR)):
        p = os.path.join(SKILLS_DIR, d, "SKILL.md")
        if not os.path.isfile(p):
            if os.path.isdir(os.path.join(SKILLS_DIR, d)):
                err(f"skill dir '{d}' has no SKILL.md")
            continue
        fm, body = read_frontmatter(p)
        if fm is None:
            err(f"skill '{d}': frontmatter missing or does not parse")
            continue
        skills[d] = fm
        if not NAME_RE.match(d):
            err(f"skill '{d}': directory name should be lowercase kebab-case")
        if fm.get("name") and fm["name"] != d:
            err(f"skill '{d}': name '{fm['name']}' does not match directory")
        desc = str(fm.get("description") or "")
        if not desc:
            err(f"skill '{d}': missing description")
        total = len(desc) + len(str(fm.get("when_to_use") or ""))
        if total > 1536:
            err(f"skill '{d}': description + when_to_use is {total} chars (> 1536)")
        elif total > 400:
            warn(f"skill '{d}': description is {total} chars (team target < 250)")
        lines = open(p, encoding="utf-8").read().count("\n") + 1
        if lines > 500:
            err(f"skill '{d}': SKILL.md has {lines} lines (> 500)")
        if fm.get("context") == "fork" and fm.get("agent"):
            ag = fm["agent"]
            if ag not in {"Explore", "Plan", "general-purpose"} and not os.path.isfile(
                    os.path.join(AGENTS_DIR, f"{ag}.md")):
                err(f"skill '{d}': context fork agent '{ag}' not found in .claude/agents/")

# ---- agents ----
agents, used, first_names = {}, set(), {}
desc_chars = 0
if not os.path.isdir(AGENTS_DIR):
    err(f"missing {AGENTS_DIR}")
else:
    for f in sorted(os.listdir(AGENTS_DIR)):
        if not f.endswith(".md"):
            continue
        p = os.path.join(AGENTS_DIR, f)
        fm, body = read_frontmatter(p)
        if fm is None:
            err(f"agent '{f}': frontmatter missing or does not parse")
            continue
        name = fm.get("name")
        if not name:
            err(f"agent '{f}': missing name")
            continue
        if name in agents:
            err(f"agent name '{name}' is duplicated ({f} and {agents[name]})")
        agents[name] = f
        if f != f"{name}.md":
            err(f"agent '{name}': filename '{f}' should be '{name}.md'")
        if ":" in name or name.startswith("-") or len(name) > 256 or not NAME_RE.match(name):
            err(f"agent '{name}': invalid name (kebab-case, no ':', not starting with '-')")
        desc = str(fm.get("description") or "")
        if not desc:
            err(f"agent '{name}': missing description")
        desc_chars += len(desc)
        if len(desc) > 600:
            warn(f"agent '{name}': description is {len(desc)} chars; keep it focused")
        color = fm.get("color")
        if color and color not in COLORS:
            err(f"agent '{name}': color '{color}' not one of {sorted(COLORS)}")
        tools = as_list(fm.get("tools"))
        sk = as_list(fm.get("skills"))
        if len(sk) > 32:
            err(f"agent '{name}': {len(sk)} skills (max 32 preloaded)")
        if len(set(sk)) != len(sk):
            err(f"agent '{name}': duplicate skills in list")
        if sk and tools and "Skill" not in tools:
            warn(f"agent '{name}': has skills but 'Skill' not in tools (preloading still works)")
        for s in sk:
            used.add(s)
            if s not in skills:
                err(f"agent '{name}': skill '{s}' not found in .claude/skills/")
            elif truthy(skills[s].get("disable-model-invocation")):
                err(f"agent '{name}': skill '{s}' has disable-model-invocation and cannot be preloaded")
        if "Agent" in tools and name != "expert-orchestrator":
            warn(f"agent '{name}': has the Agent tool; team convention is orchestrator only")
        if not body.strip():
            err(f"agent '{name}': empty system prompt body")
        model = str(fm.get("model") or "")
        if not model:
            err(f"agent '{name}': no model set (team convention; see docs/agent-brains.md)")
        elif model not in MODELS and not model.startswith("claude-"):
            err(f"agent '{name}': model '{model}' not one of {sorted(MODELS)} or a claude-* ID")
        if not os.path.isfile(os.path.join(KNOWLEDGE_DIR, name, "README.md")):
            err(f"agent '{name}': missing knowledge/{name}/README.md")
        if f"knowledge/{name}/" not in body:
            err(f"agent '{name}': body does not tell it to read knowledge/{name}/")
        m = FIRST_RE.search(body)
        if not m:
            err(f"agent '{name}': no '**Name:** <first name>.' persona line")
        elif m.group(1) in first_names:
            err(f"agent '{name}': first name '{m.group(1)}' already used by '{first_names[m.group(1)]}'")
        else:
            first_names[m.group(1)] = name

# ---- cross checks ----
if os.path.isdir(KNOWLEDGE_DIR):
    for d in sorted(os.listdir(KNOWLEDGE_DIR)):
        if os.path.isdir(os.path.join(KNOWLEDGE_DIR, d)) and d != "shared" and d not in agents:
            warn(f"knowledge/{d}/ has no matching agent")
for s, fm in skills.items():
    if s not in used and fm.get("context") != "fork" and truthy(fm.get("user-invocable", "true")) is False:
        warn(f"skill '{s}' is not preloaded by any agent and is hidden from the / menu")
if os.path.isfile(ROUTING):
    routing = open(ROUTING, encoding="utf-8").read()
    for name in agents:
        if name not in NON_ROUTED and f"`{name}`" not in routing:
            warn(f"agent '{name}' is not in the expert-routing table")
tokens = desc_chars // 4
if tokens > 12000:
    warn(f"agent descriptions ~{tokens} tokens; budget is ~15,000")

for w in warnings:
    print(f"WARN  {w}")
for e in errors:
    print(f"ERROR {e}")
print(f"\n{len(agents)} agents, {len(skills)} skills, ~{tokens} description tokens; "
      f"{len(errors)} error(s), {len(warnings)} warning(s)")
sys.exit(1 if errors else 0)
