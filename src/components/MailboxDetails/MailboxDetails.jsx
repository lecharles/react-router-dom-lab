import { useParams } from 'react-router-dom';

const MailboxDetails = (props) => {
    // mailboxId matches the :mailboxId param defined in App.jsx route path="/mailboxes/:mailboxId"
    const { mailboxId } = useParams();
    const selectedMailbox = props.mailboxes.find((mailbox) => mailbox._id === Number(mailboxId));
    return <div>MailboxDetails</div>;
};

export default MailboxDetails;