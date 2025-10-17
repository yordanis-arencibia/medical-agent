import { Component, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatbotService, ChatMessage, ChatResponse } from '../../services/chatbot.service';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.scss']
})
export class ChatbotComponent implements AfterViewChecked {
  @ViewChild('messagesContainer', { static: false }) 
  private messagesContainer!: ElementRef;

  messages: ChatMessage[] = [];
  currentMessage = '';
  isLoading = false;
  error: string | null = null;

  constructor(private chatbotService: ChatbotService) {
    // Add welcome message
    this.messages.push({
      role: 'assistant',
      content: 'Hello! I\'m your AI medical assistant. I can help you understand symptoms, conditions, and provide general medical information. How can I assist you today?',
      timestamp: new Date()
    });
  }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  sendMessage() {
    if (!this.currentMessage.trim() || this.isLoading) {
      return;
    }

    // Add user message
    const userMessage: ChatMessage = {
      role: 'user',
      content: this.currentMessage.trim(),
      timestamp: new Date()
    };
    
    this.messages.push(userMessage);
    const messageToSend = this.currentMessage.trim();
    this.currentMessage = '';
    this.isLoading = true;
    this.error = null;

    // Send to API
    this.chatbotService.sendMessage(messageToSend).subscribe({
      next: (response: ChatResponse) => {
        const assistantMessage: ChatMessage = {
          role: 'assistant',
          content: response.response,
          timestamp: new Date()
        };
        
        this.messages.push(assistantMessage);
        this.isLoading = false;
      },
      error: (error) => {
        this.error = error;
        this.isLoading = false;
        
        // Add error message
        const errorMessage: ChatMessage = {
          role: 'assistant',
          content: 'I apologize, but I\'m having trouble connecting to the medical database right now. Please try again later.',
          timestamp: new Date()
        };
        
        this.messages.push(errorMessage);
      }
    });
  }

  onKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  clearChat() {
    this.messages = [{
      role: 'assistant',
      content: 'Hello! I\'m your AI medical assistant. I can help you understand symptoms, conditions, and provide general medical information. How can I assist you today?',
      timestamp: new Date()
    }];
    this.error = null;
  }

  private scrollToBottom(): void {
    try {
      if (this.messagesContainer) {
        this.messagesContainer.nativeElement.scrollTop = 
          this.messagesContainer.nativeElement.scrollHeight;
      }
    } catch (err) {
      console.error('Error scrolling to bottom:', err);
    }
  }

  formatTime(timestamp: Date): string {
    return timestamp.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  }

  trackByIndex(index: number, item: ChatMessage): number {
    return index;
  }
}