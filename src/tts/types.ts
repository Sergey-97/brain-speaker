export interface TTSOptions {
  /** Скорость речи: 0.1 – 2.0, по умолчанию 1.0 */
  rate?: number;
  /** Тон голоса: 0.5 – 2.0, по умолчанию 1.0 */
  pitch?: number;
  /** Язык (BCP-47), например 'ru-RU' */
  language?: string;
  /** Идентификатор голоса (platform-specific) */
  voice?: string;
}

export interface TTSQueueItem {
  text: string;
  options?: TTSOptions;
}

export interface TTSState {
  isSpeaking: boolean;
  isPaused: boolean;
  queueLength: number;
}
