import { Link } from 'react-router-dom';

const MailboxList = (props) => {
    return (  
        <main>
            <h1>Mailbox List</h1>
            <ul>
                {props.mailboxes.map((mailbox) => (
                    <li key={mailbox._id} className="mail-box">
                    <Link to={`/mailboxes/${mailbox._id}`}>Mailbox {mailbox.boxOwner}</Link>
                    </li>
                ))}
            </ul>
        </main>
    );
};

export default MailboxList;