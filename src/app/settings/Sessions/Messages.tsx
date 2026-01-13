// Messages.js
import { useEffect, useRef, useState } from 'react';
import Image from "next/image";
import phoneCall from '../../../assets/callReceived.svg';
import sms from '../../../assets/sms.svg';
import axiosInterceptor from '@/interceptors/axiosInterceptor';
import SpinnerMin from '@/components/spinner/spinner-min';
import Spinner from '@/components/spinner/spinner';

interface Session {
    id: string;
    name: string;
    isRated: boolean;
    lastMessage: Message;
    status: string;
    type: string;
    escalated: number;
    active: number;
    feedback: string;
    intent: string;
    issues: string[];
    rate: number;
    startAt: number;
    endAt: number;
    summary: string;
    venueId: string;
    phoneCalls: PhoneCall[];
    reservations: Reservation[];
    venue: Venue;
    messages: Message[];
}

interface PhoneCall {
    id: string;
    customerId: string | null;
    channel: string;
    channelId: string | null;
    lkRoomId: string;
    lkRoom: string;
    phoneFromFormatted: string;
    lastReceivedMsgAt: number;
    phoneTo: string;
    phoneFrom: string;
    status: string | null;
    startAt: string | null;
    endAt: string | null;
    duration: string | null;
    cost: number | null;
    price: number | null;
    active: number;
    currency: string | null;
    createdAt: number;
    updatedAt: number;
    createdAtDate?: string;
    createdAtTime?: string;
    sessionId: string
}

interface Venue {
    id: string;
    name: string | undefined;
    city: string | undefined;
}

interface Message {
    role: string;
    type: string;
    text: string | null;
    timestamp: string;
    createdAtFormatted: string;
}

interface Reservation {
    id: string;
    venueId: string;
    sessionId: string;
    firstname: string;
    lastname: string;
    customerId: string | null;
    status: string;
    partySize: number;
    vip: number;
    duration: number;
    modifyReservationLink: string;
    notes: string;
    phone: string;
    email: string;
    date: string;
    timeSlot: string;
    timeSlotTimestamp: number;
    createdAt: number;
    updatedAt: number;
}

interface Phone {
    phoneFrom: string;
    customer: Customer;
    phoneFromFormatted: string;
    lastIntent: string;
    lastCommunicationType: string;
    lastCommunicationAt: number;
    isActiveCall: boolean;
    unreadMsgs: number;
}

interface Customer {
    id: string;
    firstname: string;
    lastname: string;
    phone: string;
    phoneId: string;
}

const Messages = ({ session, selectedPhone }: { session: Session, selectedPhone: Phone }) => {
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const [messages, setMessages] = useState<Message[]>([]);
  const [allMessages, setAllMessages] = useState<Message[]>([]);
  const [showLogs, setShowLogs] = useState<boolean>(false);
  const [logsLoaded, setLogsLoaded] = useState<boolean>(false);
  const [sessionDetailsLoading, setSessionDetailsLoading] = useState(false);

  async function toggleShowLogs(checked: boolean) {
    setShowLogs(checked);
    let messages = allMessages;
    if (!logsLoaded && checked) {
      messages = await loadSessionLogs(session.id);
      setLogsLoaded(true);
    }
    if (!checked) {
      const filteredMsgs = messages.filter((item: any) => item.type !== "log");
      setMessages(filteredMsgs);
    } else {
      setMessages([...messages]);
    }
  }

  async function loadSessionLogs(sessionId: string) {
    setSessionDetailsLoading(true);
    const res = await axiosInterceptor.get(
      `accounts/${localStorage.getItem("accountId")}/supportTickets/session/${sessionId}?messagesOnly=true`
    );
    setAllMessages(res.data);
    setSessionDetailsLoading(false);
    return res.data;
  }

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollTop = messagesEndRef.current.scrollHeight;
    }
  };

  const isUserAtBottom = () => {
    if (!messagesEndRef.current) return false;
    const { scrollTop, scrollHeight, clientHeight } = messagesEndRef.current;
    return scrollTop + clientHeight >= scrollHeight - 10;
  };

  useEffect(() => {
    if (session?.messages?.length) {
      scrollToBottom();
    }
  }, [session]);

  useEffect(() => {
    if (selectedPhone) {
      scrollToBottom();
    }
  }, [selectedPhone]);

  useEffect(() => {
    setAllMessages(session.messages);
    setMessages(session.messages);
    if (isUserAtBottom() && session?.messages?.length) {
      scrollToBottom();
    }
  }, [session.messages]);

  return (
    <div className="relative flex-grow flex flex-col p-4 pb-5 h-100 overflow-y-auto">
      

      <div className="absolute top-0 right-4 z-10">
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            className="form-checkbox"
            checked={showLogs}
            onChange={(e) => toggleShowLogs(e.target.checked)}
          />
          <span className="font-p-small font-normal text-color">Show Logs</span>
        </label>
      </div>

      <div
        ref={messagesEndRef}
        className="flex-grow flex flex-col space-y-4 overflow-y-auto"
      >
        {sessionDetailsLoading && (
          <div>
            <Spinner size='medium' />
          </div>
        )}
        {!sessionDetailsLoading &&
          messages?.map((message, index) => (
            <div
              key={index}
              className={`flex flex-col ${
                message.role === "user" ? "items-start" : "items-end"
              }`}
            >
              <div className={"max-w-[60%]"} style={{ width: "auto" }}>
                <div
                  className={`p-[14px] break-words ${
                    message.role === "user"
                      ? "bg-[#2B3E50] text-[#fff] footnote-large leading-5 rounded-tl-lg rounded-tr-lg rounded-br-lg alternate-text-color"
                      : "bg-[#B5D7D1] text-[#262626] footnote-large leading-5 rounded-tl-lg rounded-tr-lg rounded-bl-lg button-text-color"
                  }`}
                >
                  {message.text}
                </div>
                <div
                  className={`font-p-small ${
                    message.role === "user"
                      ? "text-[#262626]"
                      : "text-[#262626] items-start"
                  } mt-1`}
                >
                  <div className="flex gap-1 text-color footnote-small">
                    {message.role === "log" &&
                      `Logged at ${message.createdAtFormatted}`}
                    {message.role === "user" &&
                      `User at ${message.createdAtFormatted}`}
                    {message.role === "assistant" &&
                      `Jīnnī System Assistance at  ${message.createdAtFormatted} `}
                  </div>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Messages;

