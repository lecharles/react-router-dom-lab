import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // redirect programmatically after form submission

const MailboxForm = (props) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ boxOwner: '', boxSize: 'Small' });
    const handleSubmit = (event) => {
        event.preventDefault();
        props.addMailbox(formData);
        navigate('/mailboxes');
    };  
    return (
        <main>
            <h1>New Mailbox</h1>
            <form onSubmit={handleSubmit}>
            <label>Enter a Boxholder:</label>
            <input
                type="text"
                placeholder="Boxholder name"
                value={formData.boxOwner}
                onChange={(event) => setFormData({ ...formData, boxOwner: event.target.value })}
            />
            <label>Select a Box Size:</label>
            <select
                value={formData.boxSize}
                onChange={(event) => setFormData({ ...formData, boxSize: event.target.value })}
            >
                <option>Small</option>
                <option>Medium</option>
                <option>Large</option>
            </select>
            <button type="submit">Submit</button>
            </form>
        </main>
    );
};

export default MailboxForm;