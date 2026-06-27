export default function Form({rawFormData, getFormData, formData, handleSubmit, error, previewImg}) {
    return(
         <form className="ticket-form" onSubmit={handleSubmit}>
                <label htmlFor="avatar" className="form-input">Upload your photo here

                    <div className="avatar-placeholder">
                        <div className="avatar-placeholder-div">
                            <img src={previewImg}
                            className="avatar" alt="Avatar Placeholder" />
                        </div>
                        <input 
                            type="file" 
                            id="avatar"  
                            name="avatar"
                            onChange={getFormData}
                            hidden
                            accept="image/*" 
                            text="Drag and drop or click to upload"
                        />
                        <p className="avatar-input-text">Drag and drop or click to upload</p>
                     </div>
                     <div className="error">{error ? error.avatar : ""}</div> 
                </label>
                  
               <label htmlFor="name" className="form-input">Full Name
                     <input type="text" id="name" name="name" onChange={getFormData} value={rawFormData.name} className="input" required />
               </label>
              
               <label htmlFor="email" className="form-input">Email
                      <input type="email" id="email" name="email" onChange={getFormData} value={rawFormData.email} className="input" required />
                      <div className="error">{error ? error.email : ""}</div> 
               </label>
             
               <label htmlFor="github" className="form-input">GitHub Username
                     <input type="text" id="github" name="github" onChange={getFormData} value={rawFormData.github} className="input" required />

               </label>
              
               <button type="submit" className="input">Generate My Ticket</button>
            </form>
    )
}