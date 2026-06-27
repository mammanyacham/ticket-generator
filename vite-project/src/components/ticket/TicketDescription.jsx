export default function TicketDescription({formData}) {
    return(
        <div className="description-div">
            <h2 className="description-title">Congrats, <span className="user-name">{formData?.name}!</span> Your ticket is ready.</h2>
            <p className="description-text">We've emailed your ticket to <span className="user-email">{formData?.email}</span> and will send updates in the run up to the event.</p>
        </div>
    )
}