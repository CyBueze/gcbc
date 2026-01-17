import { CheckCircle2, Circle } from 'lucide-react';
import {Alert, AlertDescription} from '@/components/ui/alert'

const JoinGroups = ({formData}) =>{
  
  const checklist = [
    {
      id: 1,
      text: 'Join our WhatsApp Community',
      link: 'https://chat.whatsapp.com/H6pcWbM7WkOEGisotW47Xm',
    },
    {
      id: 2,
      text: 'Join our Telegram Group',
      link: 'https://t.me/globalcbc',
    },
    {
      id: 3,
      text: 'Wait for your accountability group assignment',
      info: "We'll contact you within 48 hours with your group details",
    }
  ];
  
  return (
    <>
   <div className="space-y-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Welcome Aboard, {formData.name}!</h2>
            <p className="text-gray-600">
              Complete these steps to fully join our community
            </p>
          </div>

          <div className="space-y-4">
            {checklist.map((item) => (
              <div key={item.id} className="border rounded-lg p-4 hover:bg-gray-50 transition">
                <div className="flex items-start gap-3">
                  <Circle className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{item.text}</p>
                    {item.link && (
                      <a 
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline text-sm mt-1 inline-block"
                      >
                        Click here to join →
                      </a>
                    )}
                    {item.info && (
                      <p className="text-sm text-gray-500 mt-1">{item.info}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Alert>
            <AlertDescription>
              <strong>What happens next?</strong> Our team will review your registration and assign you to an accountability group within 48 hours. You'll receive a message on WhatsApp with your group details and meeting schedule.
            </AlertDescription>
          </Alert>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">Quick Reminder:</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Weekly meetings: Sundays at 7:00 PM WAT</li>
              <li>• Join the Telegram group for live sessions and replays</li>
              <li>• WhatsApp group for community updates and announcements</li>
            </ul>
          </div>
        </div>
    </>
    )
}

export default JoinGroups