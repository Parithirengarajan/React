import { Formik,Form,FastField } from 'formik'
export default function FormikForm(){




return(
<>
<h1>Details</h1>
<Formik
   initialValues={{
    Name:"",
    DOB:"",
    SKILLS:"",
    EXPERIENCE:"",
   }
}
   onSubmit={(values)=>{
    console.log("Find it====>",values);
   }
}
>
    <Form>

    <div>
     <label>Name</label>
     <FastField type="text" name="Name"/>
     </div>

     <div>
       <label>DOB</label>
     <FastField type="date" name="DOB"/>
     </div>
     
     <div>
        <label>SKILLS</label>
     <FastField type="text" name="SKILLS"/>
     </div>
     <div>
        <label>EXPERIENCE</label>
     <FastField type="text" name="EXPERIENCE"/>
     </div>




     <button type="submit">Submit</button>
    </Form>

</Formik>
</>
);
}


