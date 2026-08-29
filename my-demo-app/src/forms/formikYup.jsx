import { Formik,Form,FastField,ErrorMessage } from "formik";
import *as Yup from "yup";



const initialValues={
    Batsman:"",
     Bowler:"",
      Wicket:"",
       Runs:"",

};
const validationSchema=Yup.object({
Batsman:Yup.string()
            .required("Enter the Batsman details"),
Bowler:Yup.string()
            .required("Enter the Bowler details"),
Wicket:Yup.string()
            .required("Enter the Wicket details"),
Runs:Yup.string()
            .required("Enter the Runs details"),

});

export default function FormikYup() {
    return(
        
<Formik
initialValues={initialValues}
validationSchema={validationSchema}
onSubmit={(Values,{resetForm})=> {
console.log("Values==>",Values);
resetForm();
}}
>
<Form>
    
    <div>
        <h1 text align="center">Cricket Summary</h1>
        <br/>
        <hr/>
    </div>
    <div>
     <label >Batsman</label>
     <FastField type="text" name="Batsman"/>
     <ErrorMessage name="Batsman"  Component="div"/>
     <br/>
        <hr/>
     </div>

     <div>
       <label>Bowler</label>
     <FastField type="text" name="Bowler"/>
     <ErrorMessage name="Bowler"  Component="div"/>
     <br/>
        <hr/>
     </div>
     
     <div>
        <label>Wicket</label>
     <FastField type="number" name="Wicket"/>
     <ErrorMessage name="Wicket"  Component="div"/>
     <br/>
        <hr/>
     </div>
     <div>
        <label>Runs</label>
     <FastField type="number" name="Runs"/>
     <ErrorMessage name="Runs"  Component="div"/>
     <br/>
        <hr/>
     </div>
     <button type="Win">Win</button>
    </Form>
    </Formik>
);
}
