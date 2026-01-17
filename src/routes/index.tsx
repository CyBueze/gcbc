import { createFileRoute } from '@tanstack/react-router'
import {useState, useRef} from 'react'
import {Button} from '@/components/ui/button'
import RegisterForm from '@/utils/RegisterForm'
import JoinGroups from '@/utils/JoinGroups'
import {Alert, AlertDescription} from '@/components/ui/alert'

export const Route = createFileRoute('/')({ component: App })

function App() {
   const [step, setStep] = useState('video');
   const [videoDone, setVideoDone] = useState(false)
  const [progress, setProgress] = useState(0)
  const [formData, setFormData] = useState(null)
  
  const videoRef = useRef(null)
  
  //update progress as player plays
  
  const handleTimeUpdate = () => {
    const video = videoRef.current
    if (!video) return

    const percent = (video.currentTime / video.duration) * 100
    setProgress(Math.floor(percent))
  }

  return (
    <div className="mx-auto mt-10 max-w-xl px-4">
      {step === 'video' && (
        <>
        <h2 className="text-2xl font-bold mb-4">A Message from Dr. Nnanna Ukpai</h2>
        <video
          className="w-full rounded-lg shadow my-4"
          controls
          ref = {videoRef}
          onTimeUpdate = {handleTimeUpdate}
          onEnded={() => {
            setVideoDone(true)
            setProgress(100)
          }}
        >
          <source src="https://qemyk4b28h.ufs.sh/f/2w2eEbTqW9unH3bUSu2r7M0dIfTV4LbcAEnRGkD6yqosXB5h" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* Progress bar */}
          <div className="w-full h-2 bg-gray-200 rounded mb-4">
            <div
              className="h-2 bg-green-600 rounded transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <div className="my-6">
          <Alert className={videoDone ? 'border-green-500 bg-green-50' : 'border-yellow-500 bg-yellow-50'}>
                <AlertDescription>
                  {videoDone ? (
                    <span className="text-green-800">✓ Great! You can now proceed to the next step.</span>
                  ) : (
                    <span className="text-yellow-800">Watch the video to unlock the registration form.</span>
                  )}
                </AlertDescription>
              </Alert>
            </div>
          
          <Button
            disabled={!videoDone}
            onClick={() => setStep('form')}
            className={`w-full py-2 rounded font-medium transition
              ${
                videoDone
                  ? 'bg-black text-white hover:bg-green-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
          >
            Proceed
          </Button>
          
        </>
      )}
      
      {step === 'form' && (
        <>
          <RegisterForm onComplete={(data)=>{
            setFormData(data)
            setStep('complete')
            }}/>
        </>
      )}
      
     {step === 'complete' && (
        <>
          <JoinGroups formData={formData}/>
        </>
      )}
      
    </div>
  );
}
