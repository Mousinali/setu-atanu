
import type React from 'react';

export interface Stat {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
  icon?: React.ReactElement;
}

export interface Widget extends Stat {
  id: string;
}

export enum Channel {
  SMS = 'Bulk SMS',
  WhatsApp = 'Business WhatsApp',
  RCS = 'Google RCS Messaging',
  Voice = 'Voice Call / OBD',
  Email = 'Email Services',
  Bot = 'AI Voice Bot',
  IVR = 'IVR Solution',
  CallCentre = 'Call Centre Solution',
}

export interface CampaignIdea {
  headline: string;
  body: string;
  cta: string;
}

export enum Role {
  SuperAdmin = 'Super Admin',
  Reseller = 'Reseller',
  ChildAccount = 'Child Account',
  Agent = 'Agent',
}

export interface User {
  id: string;
  name: string;
  role: Role;
  email?: string; 
  accountId: string;
}

export type DltEntityStatus = 'Approved' | 'Pending' | 'Rejected';

export interface DltEntity {
  id: string;
  entityName: string;
  entityId: string; // PEID
  provider: string;
  status: DltEntityStatus;
  registrationDate: string;
}

export interface SenderId {
    id: string; // The 6-char header
    status: 'Approved' | 'Pending' | 'Rejected';
    registrationDate: string;
    dltEntityId: string; // Link to the DltEntity
    headerType: string;
}

export interface ContactList {
    id: string;
    name: string;
    count: number;
    createdDate: string;
    lastUpdated: string;
}

export enum EmailCampaignStatus {
    Draft = 'Draft',
    Scheduled = 'Scheduled',
    Sending = 'Sending',
    Sent = 'Sent',
    Failed = 'Failed',
}

export interface EmailCampaign {
    id: string;
    name: string;
    status: EmailCampaignStatus;
    sent: number;
    opens: string;
    clicks: string;
    createdDate: string;
    senderName?: string;
    senderEmail?: string;
    subject?: string;
    content?: string;
    listId?: string;
    scheduleDate?: string;
    scheduleTime?: string;
}

export enum SmsCampaignStatus {
    Draft = 'Draft',
    Scheduled = 'Scheduled',
    Sending = 'Sending',
    Sent = 'Sent',
    Failed = 'Failed',
    Paused = 'Paused',
}

export interface SmsCampaign {
    id: string;
    name: string;
    status: SmsCampaignStatus;
    recipients: number;
    sentDate: string;
    cost: number;
    senderId: string;
    deliveryRate?: number;
    ctr?: number;
    delivered?: number;
}

export enum DeliveryStatus {
    Delivered = 'Delivered',
    Pending = 'Pending',
    Failed = 'Failed',
    Bounced = 'Bounced',
}

export enum MessageType {
    Promotional = 'Promotional',
    Transactional = 'Transactional',
    OTP = 'OTP',
}

export interface SmsDeliveryLog {
    id: string; 
    campaignId: string;
    campaignName: string;
    recipient: string; 
    senderId: string; 
    templateId: string; 
    sendTimestamp: string;
    deliveryTimestamp: string | null;
    status: DeliveryStatus;
    failureCode: number | null;
    operator: 'Jio' | 'Airtel' | 'VI' | 'BSNL' | 'SMARTPING';
    geoLocation: 'Maharashtra' | 'Delhi' | 'Karnataka' | 'Tamil Nadu' | 'West Bengal' | 'Uttar Pradesh' | 'Gujarat';
    messageType: MessageType;
    cost: number;
    clicked: boolean;
    userReply: string | null;
}

export enum WhatsAppCampaignStatus {
    Draft = 'Draft',
    Scheduled = 'Scheduled',
    Sending = 'Sending',
    Sent = 'Sent',
    Failed = 'Failed',
    Paused = 'Paused',
}

export interface WhatsAppCampaign {
    id: string;
    name: string;
    status: WhatsAppCampaignStatus;
    recipients: number;
    sentDate: string;
    cost: number;
    template: string;
    deliveryRate?: number;
    readRate?: number;
}

export enum RcsCampaignStatus {
    Draft = 'Draft',
    Scheduled = 'Scheduled',
    Sending = 'Sending',
    Sent = 'Sent',
    Failed = 'Failed',
}

export interface RcsCampaign {
    id: string;
    name: string;
    status: RcsCampaignStatus;
    recipients: number;
    sentDate: string;
    cost: number;
    templateType: RcsTemplateType;
}

export enum WhatsAppAgentStatus {
    Online = 'Online',
    Offline = 'Offline',
    Busy = 'Busy',
}

export type WhatsAppAgentRole = 'Admin' | 'Manager' | 'Agent' | 'Analyst';

export interface WhatsAppAgent {
    id: string;
    name: string;
    email?: string;
    mobileNumber?: string;
    role?: WhatsAppAgentRole;
    status: WhatsAppAgentStatus;
    activeConversations: number;
    avgResponseTime: string; 
    lastOnline: string; 
    avatarUrl?: string;
}

export interface WhatsAppConversation {
    id: string;
    customerName: string;
    customerNumber: string;
    lastMessage: string;
    lastMessageTime: string;
    unreadCount: number;
    status: 'Open' | 'Pending' | 'Resolved' | 'Expired';
    assignedAgentId: string | null; 
    channel: 'WhatsApp';
    tags: string[];
}

export interface ChatMessage {
    id: string;
    conversationId: string;
    senderId: string; 
    senderName: string;
    type: 'text' | 'image' | 'template' | 'note';
    content: string;
    timestamp: string;
    isInternal?: boolean; 
}

export type WhatsAppTemplateCategory = 'MARKETING' | 'UTILITY' | 'AUTHENTICATION';
export type RcsTemplateType = 'Rich Media' | 'Carousel' | 'Action Cards';

export type WhatsAppTemplateStatus = 'APPROVED' | 'PENDING' | 'REJECTED' | 'DRAFT' | 'PAUSED' | 'DISABLED' | 'FLAGGED';
export type WhatsAppQualityRating = 'GREEN' | 'YELLOW' | 'RED' | 'UNKNOWN';

export interface WhatsAppTemplateButton {
  type: 'QUICK_REPLY' | 'PHONE_NUMBER' | 'URL' | 'COPY_CODE';
  text: string;
  phone_number?: string;
  url?: string;
  example?: string[]; 
}

export interface WhatsAppTemplateComponent {
  type: 'HEADER' | 'BODY' | 'FOOTER' | 'BUTTONS';
  format?: 'TEXT' | 'IMAGE' | 'VIDEO' | 'DOCUMENT'; 
  text?: string;
  example?: { header_text?: string[]; body_text?: string[][] };
  buttons?: WhatsAppTemplateButton[];
}

export interface Template {
  id: string;
  name: string;
  channel: Channel;
  content: string;
  status: 'Approved' | 'Pending' | 'Rejected' | 'Draft' | WhatsAppTemplateStatus; 
  createdDate: string;
  category?: WhatsAppTemplateCategory | string;
  type?: RcsTemplateType;
  language?: string;
  qualityRating?: WhatsAppQualityRating;
  components?: WhatsAppTemplateComponent[];
  rejectionReason?: string;
}

export interface Product {
  id: string;
  name: Channel | string;
  unit: string;
}

export interface PricingConfig {
  id: string;
  productId: string;
  templateCategory?: WhatsAppTemplateCategory | string; 
  baseRate: number; 
  customRate?: number; 
  minResellerRate?: number; 
  maxResellerRate?: number; 
}

export interface WhiteLabelConfig {
    enabled: boolean;
    companyName?: string;
    logoUrl?: string;
    primaryColor?: string;
}

export interface FeatureAccess {
    createCampaigns: boolean;
    manageUsers: boolean;
    viewBilling: boolean;
    managePricing: boolean;
    createResellers: boolean;
    createChildAccounts: boolean;
    viewAuditLogs: boolean;
    whiteLabeling: boolean;
    apiAccess: boolean;
}

export interface Account extends User {
    companyName: string;
    phone: string;
    address: string;
    gst: string;
    pan: string;
    adminName: string;
    status: 'Active' | 'Suspended' | 'Alert';
    walletBalance: number;
    walletLimits: {
        topUp: number;
        minBalanceAlert: number;
    };
    autoRecharge: {
        enabled: boolean;
        rechargeAmount: number;
        triggerAmount: number;
    };
    whiteLabel: WhiteLabelConfig;
    pricingConfigs: PricingConfig[];
    features: FeatureAccess;
    createdDate: string;
    totalRevenue?: number;
    totalMessages?: number;
}

export interface Transaction {
  id: string;
  accountId: string;
  type: 'credit' | 'debit';
  description: string;
  amount: number;
  date: string;
  method?: 'Card' | 'Bank' | 'UPI' | 'Manual'; 
}

export interface Invoice {
  id: string;
  accountId: string;
  date: string;
  amount: number;
  status: 'Paid' | 'Pending';
  description: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  accountName: string;
  userName: string;
  action: string;
  ipAddress?: string;
  resource?: string;
}

export interface NavItem {
    name: string;
    icon?: React.ReactElement; 
    subLinks?: NavItem[];
}

export interface NavGroup {
    name: string | null;
    links: NavItem[];
}
