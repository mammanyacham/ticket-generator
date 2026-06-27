import Form from "./ticket-form/Form"
import Ticket from "./ticket/Ticket"

export default function Main({rawFormData, getFormData, formData, handleSubmit, error, previewImg, view}) {
    return(
        <main>
            {view &&
            <Form 
                    rawFormData={rawFormData}
                    getFormData={getFormData}
                    formData={formData}
                    handleSubmit={handleSubmit}
                    error={error}
                    previewImg={previewImg}
            />}

            {!view && <Ticket 
                previewImg={previewImg}
                formData={formData}
            />}
        </main>
    )
}