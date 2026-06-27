
import logo from "/images/logo-mark.svg";
import FormDescription from "./ticket-form/FormDescription";
import TicketDescription from "./ticket/TicketDescription";

export default function Header({view, formData}) {
    return(
        <header className="header">
            <div className="logo logo-header">
                <img src={logo} alt="Logo"/>
                <h1>Coding Conf</h1>
            </div> 
            
               

            {!view && <TicketDescription 
                formData={formData}
            />}
            {view && <FormDescription />}
        </header>
    )
}