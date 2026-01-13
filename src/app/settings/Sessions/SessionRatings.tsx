// Messages.js
import { useEffect, useRef, useState } from 'react';
import Image from "next/image";
import phoneCall from '../../../assets/callReceived.svg';
import sms from '../../../assets/sms.svg';
import Spinner from '@/components/spinner/spinner';
import axiosInterceptor from '@/interceptors/axiosInterceptor';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert, { AlertProps } from '@mui/material/Alert';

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

const SessionRating = ({
  session,
  setIsSessionRatingVisible,
}: {
  session: Session;
  setIsSessionRatingVisible: (value: boolean) => void;
}) => {


  const [ratings, setFinalRatings] = useState<number>(0);
  const [feedback, setFeedback] = useState('');
  const [checkedIssues, setCheckedIssues] = useState<string[]>([]);
  const [sessionRated, setSessionRated] = useState<boolean>(false);
  const [ratingInProgress, setRatingInProgress] = useState<boolean>(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState<'success' | 'error'>('success');

  const handleSnackbarClose = () => {
      setSnackbarOpen(false);
  };



  useEffect(() => {
    //if (session.rate > 0) {
      if(session.rate) setFinalRatings(session.rate)
      //setSessionRated(true)
      if(session.feedback) setFeedback(session.feedback)
      if(session.issues) setCheckedIssues(session.issues)
    //}
  }, [session]);

  const handleCheckboxChange = (event: any) => {
    const { checked, nextSibling } = event.target;
    const label = nextSibling.innerText;

    if (checked) {
      // Add the label to the checkedIssues array
      setCheckedIssues((prev) => [...prev, label]);
    } else {
      // Remove the label from the checkedIssues array
      setCheckedIssues((prev) => prev.filter((issue) => issue !== label));
    }
  };

  async function rateSession() {
    setRatingInProgress(true);
    try {
        await axiosInterceptor.post(
        `accounts/${localStorage.getItem("accountId")}/sessions/${session.id}/rate`,
        {
          rate: ratings,
          feedback: feedback,
          issues: checkedIssues
        }
      );
      
      setRatingInProgress(false);
      setIsSessionRatingVisible(false)
      setSnackbarSeverity('success');
      setSnackbarMessage('Rating submitted successfully!');
      setSnackbarOpen(true);
      session.rate = ratings
    } catch (error) {
      setRatingInProgress(false);
      setSnackbarSeverity('error');
      setSnackbarMessage('Failed to submit rating. Please try again.');
      setSnackbarOpen(true);
      setIsSessionRatingVisible(true)
    }
  }

  const setRatings = (ratings: number) => {
      setFinalRatings(ratings);
  }

  const handleFeedbackChange = (event: any) => {
    setFeedback(event.target.value)
  }


  return (
    <>
      <Snackbar
          open={snackbarOpen}
          autoHideDuration={6000}
          onClose={handleSnackbarClose}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
          <MuiAlert
              onClose={handleSnackbarClose}
              severity={snackbarSeverity}
              sx={{ width: '100%' }}
          >
              {snackbarMessage}
          </MuiAlert>
      </Snackbar>


      <div className="w-100">
        <div className="mt-2 pl-2">
          {!ratingInProgress && (
            <div className="flex justify-center gap-2.5 mt-3">
            {/* Star 1 */}
            <div
              onClick={() => setRatings(1)}
              className="object-contain shrink-0 w-4 aspect-square cursor-pointer"
            >
              {ratings > 0 ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 17 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.4 0.599976L10.6868 5.47074L15.8 6.26017L12.1 10.0494L12.9772 15.4L8.40439 12.8712L3.82632 15.3982L4.70351 10.0477L1 6.25666L6.11316 5.46723L8.4 0.599976Z"
                    fill="var(--star-color)"
                    stroke="var(--star-color)"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 17 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.4 0.599976L10.6868 5.47074L15.8 6.26017L12.1 10.0494L12.9772 15.4L8.40439 12.8712L3.82632 15.3982L4.70351 10.0477L1 6.25666L6.11316 5.46723L8.4 0.599976Z"
                    stroke="var(--star-color)"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
          
            {/* Star 2 */}
            <div
              onClick={() => setRatings(2)}
              className="object-contain shrink-0 w-4 aspect-square cursor-pointer"
            >
              {ratings > 1 ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 17 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.4 0.599976L10.6868 5.47074L15.8 6.26017L12.1 10.0494L12.9772 15.4L8.40439 12.8712L3.82632 15.3982L4.70351 10.0477L1 6.25666L6.11316 5.46723L8.4 0.599976Z"
                    fill="var(--star-color)"
                    stroke="var(--star-color)"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 17 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.4 0.599976L10.6868 5.47074L15.8 6.26017L12.1 10.0494L12.9772 15.4L8.40439 12.8712L3.82632 15.3982L4.70351 10.0477L1 6.25666L6.11316 5.46723L8.4 0.599976Z"
                    stroke="var(--star-color)"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
          
            {/* Star 3 */}
            <div
              onClick={() => setRatings(3)}
              className="object-contain shrink-0 w-4 aspect-square cursor-pointer"
            >
              {ratings > 2 ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 17 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.4 0.599976L10.6868 5.47074L15.8 6.26017L12.1 10.0494L12.9772 15.4L8.40439 12.8712L3.82632 15.3982L4.70351 10.0477L1 6.25666L6.11316 5.46723L8.4 0.599976Z"
                    fill="var(--star-color)"
                    stroke="var(--star-color)"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 17 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.4 0.599976L10.6868 5.47074L15.8 6.26017L12.1 10.0494L12.9772 15.4L8.40439 12.8712L3.82632 15.3982L4.70351 10.0477L1 6.25666L6.11316 5.46723L8.4 0.599976Z"
                    stroke="var(--star-color)"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
          
            {/* Star 4 */}
            <div
              onClick={() => setRatings(4)}
              className="object-contain shrink-0 w-4 aspect-square cursor-pointer"
            >
              {ratings > 3 ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 17 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.4 0.599976L10.6868 5.47074L15.8 6.26017L12.1 10.0494L12.9772 15.4L8.40439 12.8712L3.82632 15.3982L4.70351 10.0477L1 6.25666L6.11316 5.46723L8.4 0.599976Z"
                    fill="var(--star-color)"
                    stroke="var(--star-color)"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 17 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.4 0.599976L10.6868 5.47074L15.8 6.26017L12.1 10.0494L12.9772 15.4L8.40439 12.8712L3.82632 15.3982L4.70351 10.0477L1 6.25666L6.11316 5.46723L8.4 0.599976Z"
                    stroke="var(--star-color)"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
          
            {/* Star 5 */}
            <div
              onClick={() => setRatings(5)}
              className="object-contain shrink-0 w-4 aspect-square cursor-pointer"
            >
              {ratings > 4 ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 17 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.4 0.599976L10.6868 5.47074L15.8 6.26017L12.1 10.0494L12.9772 15.4L8.40439 12.8712L3.82632 15.3982L4.70351 10.0477L1 6.25666L6.11316 5.46723L8.4 0.599976Z"
                    fill="var(--star-color)"
                    stroke="var(--star-color)"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 17 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.4 0.599976L10.6868 5.47074L15.8 6.26017L12.1 10.0494L12.9772 15.4L8.40439 12.8712L3.82632 15.3982L4.70351 10.0477L1 6.25666L6.11316 5.46723L8.4 0.599976Z"
                    stroke="var(--star-color)"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
          </div>
          
          )}
          {ratingInProgress && (
            <Spinner />
          )}
        </div>
     {!ratingInProgress && (
          <div>

            <div className="mt-4 ">
              <div className="flex gap-3 w-100 mt-3  justify-center ">
                <div className="flex justify-center  gap-1">
                  <input type="checkbox" onChange={handleCheckboxChange} checked={checkedIssues.includes('Transcription Accuracy')} disabled={sessionRated} />
                  <label className="text-[12px] text-color">Transcription Accuracy</label>
                </div>
                <div className="flex justify-center  gap-1">
                  <input type="checkbox" onChange={handleCheckboxChange} checked={checkedIssues.includes('Speed')} disabled={sessionRated} />
                  <label className="text-[12px] text-color">Speed</label>
                </div>
                <div className="flex justify-center  gap-1">
                  <input type="checkbox" onChange={handleCheckboxChange} checked={checkedIssues.includes('Comprehension')} disabled={sessionRated} />
                  <label className="text-[12px] text-color">Comprehension</label>
                </div>
                <div className="flex justify-center  gap-1">
                  <input type="checkbox" onChange={handleCheckboxChange} checked={checkedIssues.includes('Effectiveness')} disabled={sessionRated} />
                  <label className="text-[12px] text-color">Effectiveness</label>
                </div>
                <div className="flex justify-center  gap-1">
                  <input type="checkbox" onChange={handleCheckboxChange} checked={checkedIssues.includes('Technical Issues')} disabled={sessionRated} />
                  <label className="text-[12px] text-color">Technical Issues</label>
                </div>
              </div>
              <div className="flex justify-center mt-2">
                <div className="w-[90%] max-w-[1200px]">
                  <textarea
                    rows={5}
                    cols={50}
                    placeholder="Additional Feedback"
                    onChange={handleFeedbackChange}
                    className="font-p-small px-2 pt-3 text-[#262626] w-full rounded-md border border-[#DEE2E6]"
                    value={feedback}
                    disabled={sessionRated}
                  >
                  </textarea>
                </div>
              </div>

            </div>
            <div className="w-100 flex justify-center mt-2">
              <button className="px-3 bg-[#FFB2A4] text-[12px] text-[#2B3E50] rounded-md py-1.5" onClick={() => rateSession()}>Submit</button>
            </div>

          </div>
        )}
      </div>
    </>
  );
};

export default SessionRating;
