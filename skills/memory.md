# Memory Search

Search past conversations and decisions stored in memvid.

## When to Use
- User asks "what did we discuss about X?"
- User asks "why did we decide to do X?"
- You need context from previous sessions
- User references past work not in current context

## Prerequisites
- `memvid` CLI installed
- Project has `.claude/mind.mv2` file

## Commands

### Quick Search
```bash
memvid find .claude/mind.mv2 --query "search terms" --limit 5
```

### Ask a Question (AI-powered)
```bash
memvid ask .claude/mind.mv2 "why did we choose this approach?"
```

### View Recent Activity
```bash
memvid timeline .claude/mind.mv2 --limit 10
```

### Search with Context Lines
```bash
memvid find .claude/mind.mv2 --query "auth" --limit 3
```

## Workflow

1. **Check memory exists:**
   ```bash
   ls .claude/mind.mv2 2>/dev/null || echo "No memory file found"
   ```

2. **Search for relevant context:**
   ```bash
   memvid find .claude/mind.mv2 --query "user question keywords" --limit 5
   ```

3. **Summarize findings** for the user

4. **If no memory file**, suggest:
   ```
   Create one with: memvid create .claude/mind.mv2
   Then add content with: memvid put .claude/mind.mv2 --input <file>
   ```

## Example

User: "What authentication approach did we use?"

```bash
# First check memory exists
ls .claude/mind.mv2

# Search
memvid find .claude/mind.mv2 --query "authentication auth login jwt session" --limit 5
```

Then summarize the findings clearly for the user.
