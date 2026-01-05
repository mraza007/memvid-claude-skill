# Memvid Claude Plugin

Search your conversation history from within Claude Code using [memvid](https://github.com/memvid/memvid).

## Features

- **`/memory`** - Search past conversations and decisions
- **Session context** - Shows memory availability at session start

## Installation

### Prerequisites

Install memvid CLI:
```bash
pip install memvid
```

### Install Plugin

```bash
/plugin install mraza007/memvid-claude-skill
```

## Usage

### Search Memory

Ask Claude to search your memory:
- "What did we discuss about authentication?"
- "Why did we choose React for this project?"
- "What was the bug we fixed last week?"

Or invoke directly:
```
/memory
```

### Direct CLI Usage

```bash
# Search
memvid find .claude/mind.mv2 --query "your search"

# Ask a question
memvid ask .claude/mind.mv2 "why did we do X?"

# View timeline
memvid timeline .claude/mind.mv2 --limit 20

# Stats
memvid stats .claude/mind.mv2
```

## Adding Memories

Use the memvid CLI to add content:

```bash
# Create memory file
memvid create .claude/mind.mv2

# Add a document
memvid put .claude/mind.mv2 --input notes.txt

# Add text directly
echo "Important decision: chose PostgreSQL for the database" | memvid put .claude/mind.mv2 --stdin
```

## License

MIT
