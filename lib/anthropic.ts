import Anthropic from '@anthropic-ai/sdk'

function createAnthropicClient() {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    throw new Error(
      'Missing Anthropic environment variable: ANTHROPIC_API_KEY must be set'
    )
  }
  return new Anthropic({ apiKey })
}

let client: Anthropic | null = null

export function getAnthropic() {
  if (!client) {
    client = createAnthropicClient()
  }
  return client!
}
