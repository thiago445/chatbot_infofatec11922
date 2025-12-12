import { useRef } from "react";

const ChatForm = ({chatHistory,setChatHistory,generateBotResponse})=> {
    const inputRef = useRef();

    const handleFormSubmit = (e) => {
        e.preventDefault();
        const userMessage = inputRef.current.value.trim();
        if(!userMessage) return;
        inputRef.current.value="";

        setChatHistory((history) => [...history, { role :"user", text:userMessage}]);
        //adiciona a mensagem pensando..
        setTimeout(() => setChatHistory((history) => [...history, { role :"model", text:"Thinking...."}]),600)

        generateBotResponse([...chatHistory, {role :"user", text:`using the details provided above, please address this query: ${userMessage}`}]);
    };


    return(
         <form action="#" className="chat-form" onSubmit={handleFormSubmit}>
            <input ref={inputRef} type="text" placeholder="Message..." className="message-input" required />
            <button className="material-symbols-rounded">Arrow_upward</button>
          </form>
    )
}

export default ChatForm