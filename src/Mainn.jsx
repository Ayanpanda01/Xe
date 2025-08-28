import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from './loginSlice';
import { generateContent } from "./Model";
import logo from './logoo.jpg';
import { addHistory } from './loginSlice';
const Mainn = () => {
   const dispatch = useDispatch();
  const [input, setInput] = useState("");
  const [response, setResponse] = useState(""); // Stores the full response from the model
  const [loading, setLoading] = useState(false);
  const [displayedResponse, setDisplayedResponse] = useState(""); // Stores the part of the response to be displayed with a typing effect

  const handleSubmit = async (prompt) => {
    const promptToSend = typeof prompt === 'string' ? prompt : input;
    if (!promptToSend) return;

    setLoading(true);
    setResponse("");
    setDisplayedResponse("");
    setInput(""); // Clear input field

    const output = await generateContent(promptToSend);
    setResponse(output);
    setLoading(false);
    dispatch(addHistory({ prompt: promptToSend, response: output })); // Save to history
  };

  // Typing effect for the response
  useEffect(() => {
    if (response) {
      let i = 0;
      const intervalId = setInterval(() => {
        setDisplayedResponse(response.slice(0, i));
        i++;
        if (i > response.length) {
          clearInterval(intervalId);
        }
      }, 20); // Typing speed in ms

      return () => clearInterval(intervalId);
    }
  }, [response]);

   
    const user = useSelector((state) => state.login.user);
    const [timeOfDay, setTimeOfDay] = useState('');

     const updateGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setTimeOfDay('Good Morning');
    } else if (hour < 18) {
      setTimeOfDay('Good Afternoon');
    } else {
      setTimeOfDay('Good Evening');
    }
  };

  useEffect(() => {
    updateGreeting(); // Initial call
    const interval = setInterval(updateGreeting, 60 * 1000); // Update every minute

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !loading) {
      handleSubmit();
    }
  };

  const promptCards = [
    { text: 'Suggest beautiful places to see on an upcoming road trip', icon: 'ri-compass-3-fill' },
    { text: 'Plan a dinner at a top restaurant in the city', icon: 'ri-restaurant-2-fill' },
    { text: 'Organize a surprise birthday party', icon: 'ri-gift-2-fill' },
    { text: 'Create a weekend getaway itinerary', icon: 'ri-map-pin-2-fill' },
  ];

  return (
    <div className='h-screen w-screen bg-black flex relative justify-center items-center flex-col gap-6 md:gap-12 p-4 '>
      <img src={logo} alt="" className='w-[128px] h-32 object-contain absolute top-[0px] left-[10%] translate-x-[-50%] lg:block md:block hidden' />
      <button className='bg-gradient-to-br from-white to-gray-500/80 text-black px-4 py-2 rounded absolute top-6 right-4 active:scale-90 transition-transform duration-200 font-semibold' onClick={() => dispatch(logout())}>Logout</button>
      <h1 className='text-white text-xl md:text-3xl font-medium bg-gradient-to-br from-white to-gray-600 text-center' style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' ,backgroundClip: 'text'}}>Hello {user?.username+' '} {timeOfDay}<br />How can I help you?</h1>
      <div className='grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-[900px]'>
        {!response && promptCards.map((card, index) => (
          <div 
            key={index}
            className='h-36 w-full rounded-md bg-gray-500 p-2 text-center text-white/80 font-medium active:scale-90 transition-all duration-200 relative text-sm flex items-center justify-center cursor-pointer hover:bg-gray-600'
            onClick={() => !loading && handleSubmit(card.text)}
          >
            {card.text}
            <div className='absolute right-2 bottom-2 rounded-full w-7 h-7 bg-white flex items-center justify-center'>
              <i className={`${card.icon} text-black`}></i>
            </div>
          </div>
        ))}
      </div>
      <div className='max-w-[900px] w-full min-h-[120px] flex justify-center items-center'>
        {loading && (
          <div className='w-full bg-white/10 p-4 rounded-md'>
            <div className="flex space-x-2 justify-center items-center">
              <span className="sr-only">Loading...</span>
              <div className="h-2 w-2 bg-white rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              <div className="h-2 w-2 bg-white rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="h-2 w-2 bg-white rounded-full animate-bounce"></div>
            </div>
          </div>
        )}
        {displayedResponse && !loading && (
          <div className='ans max-w-[900px] w-full bg-white/10 text-white p-4 rounded-md text-sm md:text-base max-h-72 overflow-y-scroll'>
            <h2 className='font-semibold mb-2'>Response:</h2>
            <p className='whitespace-pre-wrap'>{displayedResponse}</p>
          </div>
        )}
      </div>
      <div className='mt-6 flex items-center gap-4 bg-white w-full max-w-[900px] rounded-[100px] px-4 sm:px-6 py-2 justify-between'>
        <input 
          type="text" 
          placeholder='Type your message here...' 
          className='text-black text-sm p-2 rounded-md border-none outline-none flex-grow bg-transparent placeholder:text-black/70' 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <div className='flex items-center gap-4'>
          <i className="ri-mic-2-line text-black/70 cursor-pointer"></i>
          <i className="ri-send-plane-2-fill text-black/70 cursor-pointer" onClick={() => handleSubmit()}></i>
          <i className="ri-upload-2-line text-black/70 cursor-pointer"></i>
        </div>
      </div>
    </div>
  )
}

export default Mainn;