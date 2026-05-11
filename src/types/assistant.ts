// Состояния голосового ассистента
export type AssistantState =
  | 'idle'        // ожидание
  | 'listening'   // запись голоса
  | 'processing'  // обработка LLM
  | 'speaking'    // воспроизведение ответа

export interface AssistantSession {
  state: AssistantState;
  transcript: string;   // распознанный текст пользователя
  response: string;     // ответ LLM
  error: string | null;
}
