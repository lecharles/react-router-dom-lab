import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // redirect programmatically after form submission

const MailboxForm = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ boxOwner: '', boxSize: 'Small' });
    const handleSubmit = (event) => {
        event.preventDefault();
        props.addMailbox(formData);
        navigate('/mailboxes');
    };  
    return <div>MailboxForm</div>;
};

export default MailboxForm;