import { AnsiUp } from 'ansi_up'

export type LogNodeType = 'line' | 'group' | 'error' | 'warning'

export interface LogLineNode {
  type: 'line' | 'error' | 'warning'
  id: number
  timestamp: string | null
  text: string
  html: string
}

export interface LogGroupNode {
  type: 'group'
  id: number
  timestamp: string | null
  title: string
  titleHtml: string
  children: (LogLineNode | LogGroupNode)[]
  isClosed: boolean
}

export type LogNode = LogLineNode | LogGroupNode

// Create a singleton so we don't recreate the class on every parse
const ansiUp = new AnsiUp()
ansiUp.use_classes = true // use CSS classes instead of inline styles for better customization

const TIMESTAMP_REGEX = /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d+Z)\s+(.*)$/
const COMMAND_REGEX = /^##\[(group|endgroup|error|warning)\](.*)$/

export function parseLogs(rawText: string): LogNode[] {
  const lines = rawText.split('\n')
  const rootNodes: LogNode[] = []
  
  // A stack to keep track of the current nested group
  // Although GitHub actions usually doesn't nest groups deeply, this handles it cleanly
  const groupStack: LogGroupNode[] = []
  
  let idCounter = 1

  for (let rawLine of lines) {
    if (!rawLine.trim() && rawLine !== "") continue

    let timestamp: string | null = null
    let content = rawLine

    // Extract ISO timestamp if present
    const tsMatch = content.match(TIMESTAMP_REGEX)
    if (tsMatch) {
      timestamp = tsMatch[1]
      content = tsMatch[2]
    }

    // Detect GitHub Action Commands
    const cmdMatch = content.match(COMMAND_REGEX)
    
    if (cmdMatch) {
      const command = cmdMatch[1] // 'group', 'endgroup', 'error', 'warning'
      const payload = cmdMatch[2].trim()

      if (command === 'group') {
        const newGroup: LogGroupNode = {
          type: 'group',
          id: idCounter++,
          timestamp,
          title: payload,
          titleHtml: ansiUp.ansi_to_html(payload),
          children: [],
          isClosed: false
        }
        
        if (groupStack.length > 0) {
          groupStack[groupStack.length - 1].children.push(newGroup)
        } else {
          rootNodes.push(newGroup)
        }
        groupStack.push(newGroup)
        continue
      } 
      else if (command === 'endgroup') {
        if (groupStack.length > 0) {
          const finishedGroup = groupStack.pop()!
          finishedGroup.isClosed = true
        }
        // If there's an endgroup without a group, ignore it
        continue
      }
      else if (command === 'error' || command === 'warning') {
        const node: LogLineNode = {
          type: command as 'error' | 'warning',
          id: idCounter++,
          timestamp,
          text: payload,
          html: ansiUp.ansi_to_html(payload)
        }
        if (groupStack.length > 0) {
          groupStack[groupStack.length - 1].children.push(node)
        } else {
          rootNodes.push(node)
        }
        continue
      }
    }

    // Normal line
    const node: LogLineNode = {
      type: 'line',
      id: idCounter++,
      timestamp,
      text: content,
      html: ansiUp.ansi_to_html(content)
    }

    if (groupStack.length > 0) {
      groupStack[groupStack.length - 1].children.push(node)
    } else {
      rootNodes.push(node)
    }
  }

  return rootNodes
}
