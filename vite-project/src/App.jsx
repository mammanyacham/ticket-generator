import { useState } from "react";
import Header from "./components/Header";
import Main  from "./components/Main";
import linesDecor from "/images/pattern-lines.svg";
import squigglyTopDecor from "/images/pattern-squiggly-line-top.svg";
import circleDecor from "/images/pattern-circle.svg";
import squigglyBottomDecor from "/images/pattern-squiggly-line-bottom-mobile-tablet.svg";
import uploadIcon from "/images/icon-upload.svg";
import infoIcon from "/images/icon-info.svg"; 

// todo
/*
    - add form validation > Done
    - add error messages > Done
    - add user information to ticket message 
    - add loading symbol when submitting form
*/ 

export default function App() {
    const [rawFormData, setRawFormData] = useState(
        {
            avatar: "",
            name: "",
            email: "",
            github: ""
        }
    );
    const [formData, setFormData] = useState(null);
    const [error, setError] = useState('');
    const [preview, setPreview] = useState(uploadIcon);
    const [view, setView] = useState(true);
 
    function getFormData(e) {
        const { name, value, files, type} = e.target;

        if (type === "file") {
            const file = files[0];

            setRawFormData((prevData) => ({
                ...prevData,
                [name]: file
            }));

            setPreview(URL.createObjectURL(file));
        } else{
            
            setRawFormData((prevData) => ({
                ...prevData,
                [name]: value
            }));
        }

    }

    function handleValidation(data) {
        let newErrors = {...error}


        const allowedTypes = ["image/jpeg", "image/png"];
        const maxSize = 500 * 1024;


        newErrors.avatar = !data.avatar ? <p className="error"> <img src={infoIcon}/>Upload Image</p> : !allowedTypes.includes(data.avatar.type) ? "Only JPG and PNG format allowed" : data.avatar.size > maxSize ? "File too large. Please upload image under 500kb" : "";

        newErrors.email = !data.email || !data.email.includes('@') || !data.email.includes('.') ?  <p className="error"> <img src={infoIcon}/>Invalid Email Address</p> : "";


        setError(newErrors);
        const hasErrors = Object.values(newErrors).some(error => error !== "");

        if (!hasErrors) {
            setView(prev => !prev);
        }

        
        
    }

    function handleSubmit(e) {
        e.preventDefault();
        setFormData(rawFormData);

         handleValidation(rawFormData);
        console.log(formData);
    }

    console.log(rawFormData);
    console.log(error)
    return(
    <>
        <div className="decoration">
            <img src={linesDecor} alt="Decoration" className="decoration-img1" />
            <img src={squigglyTopDecor} alt="Decoration" className="decoration-img2" />
            <img src={circleDecor} alt="Decoration" className="decoration-img3" />
            <img src={squigglyBottomDecor} alt="Decoration" className="decoration-img4" />
        </div>
        <div className="container">
            <Header 
                view={view}
                formData={formData}
            />
            <Main 
                getFormData={getFormData}
                rawFormData={rawFormData}
                formData={formData}
                handleSubmit={handleSubmit}
                error={error}
                previewImg={preview}
                view={view}
            />
        </div>
    </>    
        
    )
}