import { useState, useRef, useEffect } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown"
import { v4 as uuidv4 } from 'uuid';

import EmptyChat from "../Components/EmptyChat";

function ChatWindow() {
    const [question, setQuestion] = useState([]);
    const [chatList, setChatList] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [chatList])

    const dummyQuestions = [
        { text: "This is a question", author: "user" },
        { text: "This is a answer", author: "model" },
        { text: "This is a question. Like a really really big question to text the overflow of this p tag", author: "user" },
        { text: "This is a answer", author: "model" },
        { text: "This is a question", author: "user" },
        { text: "This is a answer", author: "model" },
        { text: "This is a answer", author: "model" },
        { text: "This is a answer", author: "model" },
        { text: "This is a answer", author: "model" },
        { text: "This is a answer", author: "model" },
        { text: "This is a answer", author: "model" },
        { text: "This is a answer", author: "model" },
        { text: "This is a answer", author: "model" },
    ];

    const queryModel = async () => {

        if (question.length !== 0) {

            setChatList(prev => [...prev, { "text": question, "author": "user" }]);
            setIsLoading(true);
            setQuestion("");

            try {
                const res = await axios.post("http://127.0.0.1:8000/ask", {
                    question: question
                })

                setChatList(prev => [...prev, { "text": res.data.answer, "author": "model" }]);
            }
            finally {
                setIsLoading(false);
            }
        }
    }

    return (
        <>
            <div className="h-screen w-screen flex items-center justify-center bg-gray-200">
                <div className="flex flex-col items-center justify-center w-[80%] h-[80%]  rounded-xl bg-white">
                    <div className="h-full w-full p-[5px] flex flex-col overflow-y-auto">
                        {chatList.length === 0 ? (
                            <EmptyChat />
                        ) : (
                            <>
                                {chatList.map((chatItem) => {
                                    if (chatItem.author === "user") {
                                        return (
                                            <div
                                                className="w-full flex justify-end"
                                                key={uuidv4()}
                                            >
                                                <div className="max-w-[70%] my-[10px] p-[10px] w-fit flex flex-col items-end bg-gray-100 border border-gray-200 text-gray-900 border rounded-xl">
                                                    <section className="mx-[2px] break-words whitespace-pre-wrap font-semibold">
                                                        <ReactMarkdown>{chatItem.text}</ReactMarkdown>
                                                    </section>
                                                </div>
                                            </div>
                                        );
                                    } else {
                                        return (
                                            <div
                                                className="w-full flex justify-start"
                                                key={uuidv4()}
                                            >
                                                <div className="max-w-[70%] my-[10px] w-fit p-[10px] flex flex-col items-start bg-slate-50 border border-slate-200 text-slate-900 border rounded-xl">
                                                    <section className="mx-[2px] break-words whitespace-pre-wrap font-semibold">
                                                        <ReactMarkdown>{chatItem.text}</ReactMarkdown>
                                                    </section>
                                                </div>
                                            </div>
                                        );
                                    }
                                })}
                                <div ref={bottomRef} />
                            </>
                        )}
                    </div>


                    <div className="w-full flex items-center bg-white rounded-2xl shadow-md focus-within:shadow-lg transition-shadow duration-200 px-3 py-2 border">
                        <input
                            type="text"
                            value={question}
                            onChange={(e) => setQuestion(e.target.value)}
                            placeholder="Ask something..."
                            className="
                                        flex-1 bg-transparent outline-none
                                        text-gray-800 placeholder-gray-400
                                        px-2
                                    "
                        />

                        <button
                            onClick={queryModel}
                            disabled={isLoading}
                            className={`
                                    ml-2 px-4 py-2 rounded-xl text-sm font-medium
                                    transition-all duration-200
                                    ${isLoading
                                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                                    : "bg-black text-white hover:bg-gray-800"
                                }
                                 `}
                        >
                            Enter
                        </button>
                    </div>

                </div>
            </div>
        </>
    )

}

export default ChatWindow