import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface PressItem {
  logo: string;
  outlet: string;
  headline: string;
}

export interface MethodologyStep {
  title: string;
  description: string;
  icon: React.ReactNode;
  step: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}