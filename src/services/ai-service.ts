import { AIService } from './types';
import { MockAIService } from './mock-ai-service';

export function createAIService(): AIService {
  // Future: check for env variable and return real service
  // if (process.env.NEXT_PUBLIC_OPENAI_API_KEY) {
  //   return new OpenAIService(process.env.NEXT_PUBLIC_OPENAI_API_KEY);
  // }
  return new MockAIService();
}
