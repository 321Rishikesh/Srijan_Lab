import { type ChatMessage } from '@/hooks/use-realtime-chat'

// Extend the ChatMessage style type to include additional styles
export type CommandStyle = ChatMessage['style'] | 'red' | 'pink' | 'white'

export interface CommandResult {
  content: string
  style?: CommandStyle
  formattedContent?: string // For special formatting like links, bold, etc.
}

// Format links in text
const formatLinks = (text: string): string => {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return text.replace(urlRegex, `<a href="$1" class="text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">$1</a>`);
}

// Text formatting utilities
const formatText = (text: string, format: string): string => {
  switch (format) {
    case 'bold':
      return `<strong class="font-bold">${text}</strong>`;
    case 'italic':
      return `<em class="italic">${text}</em>`;
    case 'underline':
      return `<u class="underline">${text}</u>`;
    case 'blockquote':
      return `<blockquote class="border-l-2 border-gray-500 pl-2 italic text-gray-400">${text}</blockquote>`;
    default:
      return text;
  }
}

export const handleCommand = (command: string, content: string): CommandResult | null => {
  const cmd = command.toLowerCase();
  
  // Special styling commands
  switch (cmd) {
    case '/graj':
      return { 
        content,
        style: 'golden'
      };
    case '/matrix':
      return {
        content,
        style: 'matrix'
      };
    case '/rainbow':
      return {
        content,
        style: 'rainbow'
      };
    case '/neon':
      return {
        content,
        style: 'neon'
      };
    case '/red':
      return {
        content,
        style: 'red'
      };
    case '/pink':
      return {
        content,
        style: 'pink'
      };
    case '/white':
      return {
        content,
        style: 'white'
      };
  }

  // Text formatting commands
  switch (cmd) {
    case '/b':
    case '/bold':
      return {
        content,
        formattedContent: formatText(content, 'bold')
      };
    case '/i':
    case '/italic':
      return {
        content,
        formattedContent: formatText(content, 'italic')
      };
    case '/u':
    case '/underline':
      return {
        content,
        formattedContent: formatText(content, 'underline')
      };
    case '/quote':
      return {
        content,
        formattedContent: formatText(content, 'blockquote')
      };
  }

  return null;
}

// Process any text to format links
export const processMessageContent = (content: string, formattedContent?: string): string => {
  if (formattedContent) return formattedContent;
  return formatLinks(content);
}

// Available commands help
export const commandsList = [
  { command: '/graj', description: 'Golden message style' },
  { command: '/matrix', description: 'Matrix-style green text' },
  { command: '/rainbow', description: 'Rainbow gradient text' },
  { command: '/neon', description: 'Neon glow effect' },
  { command: '/b or /bold', description: 'Bold text' },
  { command: '/i or /italic', description: 'Italic text' },
  { command: '/u or /underline', description: 'Underlined text' },
  { command: '/quote', description: 'Blockquote format' },
  { command: '/red', description: 'Red text style' },
  { command: '/pink', description: 'Pink text style' },
  { command: '/white', description: 'White text style' },
  { command: 'URLs', description: 'Links are automatically formatted' }
];
