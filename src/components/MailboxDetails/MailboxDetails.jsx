import { useParams } from 'react-router-dom';

const MailboxDetails = (props) => {
    // mailboxId matches the :mailboxId param defined in App.jsx route path="/mailboxes/:mailboxId"
    const { mailboxId } = useParams();
    const selectedMailbox = props.mailboxes.find((mailbox) => mailbox._id === Number(mailboxId));
    
    if (!selectedMailbox) return <h2>Mailbox Not Found!</h2>;

    return (
    <main>
        <h1>{selectedMailbox.boxOwner}'s Mailbox</h1>
        <h2>Details</h2>
        <p>Boxholder: {selectedMailbox.boxOwner}</p>
        <p>Box Size: {selectedMailbox.boxSize}</p>
        {/* _id is a Date.now() timestamp. Converting to a readable date using the built-in Date object */}
        <p>Created on: {new Date(selectedMailbox._id).toLocaleDateString()}</p>
        <p>Unique Id.: {selectedMailbox._id}</p>
    </main>
    );
};

export default MailboxDetails;