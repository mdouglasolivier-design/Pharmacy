import { useState, useEffect } from 'react';


const MessagePage = () => {
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const response = await fetch('/api/messages');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                setMessages(data);
            } catch (error) {
                console.error('There was an error fetching the messages!', error);
            }
        };

        fetchMessages();
    }, []);

    return (
        <main className="content-page">
            <div className="site-container">
                <header className="content-page__header">
                    <span className="eyebrow">Carewell workspace</span>
                    <h1 className="section-title">Customer messages</h1>
                    <p className="section-copy">Messages sent through the Carewell contact form.</p>
                </header>
                {messages.length ? (
                    <div className="data-table-wrap">
                        <table className="data-table">
                            <thead>
                                <tr><th>Email</th><th>Mobile number</th><th>Message</th><th>Sent at</th></tr>
                            </thead>
                            <tbody>
                                {messages.map((message) => (
                                    <tr key={message._id}>
                                        <td>{message.email}</td>
                                        <td>{message.mobileNumber}</td>
                                        <td className="message-cell">{message.message}</td>
                                        <td>{new Date(message.createdAt).toLocaleString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="catalog-state">There are no messages yet.</div>
                )}
            </div>
        </main>
    );
};

export default MessagePage;
