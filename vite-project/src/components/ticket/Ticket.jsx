import logo from "/images/logo-mark.svg";
import githubLogo from "/images/icon-github.svg";

export default function Ticket({previewImg, formData}) {

    const date = new Date();
    const formattedDate = date.toLocaleDateString();
    return(
        <div className="ticket-container">
            <div className="logo ticket-logo">
                <div className="logo-img">
                    <img src={logo} alt="Logo"/>
                </div>
                <div className="ticket-header">
                    <p className="ticket-name">Coding Conf</p>
                    <div className="ticket-github-date">{formattedDate} / Kaduna, NG</div>
                </div>
            </div> 


            <div className="logo ticket-logo">
                <div >
                    <img src={previewImg} alt="Logo" className="ticket-preview-img"/>
                </div>
                <div className="ticket-header">
                    <p className="ticket-name">{formData?.name}</p>
                    <div className="ticket-github-date"><img src={githubLogo}/>{formData?.github}</div>
                </div>
            </div> 
            <div className="ticket-id">90327#</div>
        </div>
    )
}