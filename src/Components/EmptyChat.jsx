function EmptyChat() {
    return (
        <div className="h-full w-full flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-3xl font-semibold text-gray-700 mb-2">
                    How can I help you?
                </h1>
                <p className="text-gray-400">
                    Ask a question to get started
                </p>
            </div>
        </div>
    );
}

export default EmptyChat;