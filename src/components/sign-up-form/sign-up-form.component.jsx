import { useState } from "react";
import { useDispatch } from "react-redux";

import { createAuthUserWithEmailAndPassword, createUserDocumentFromAuth } from "../../utils/firebase/firebase.utils";
import FormInput from "../form-input/form-input.component";
import {SignUpContainer} from './sign-up-form.styles';
import Button from "../button/button.component";
import { signUpStart } from "../../store/user/user.action";
//import { UserContext } from "../../context/user.context";

const defaultFormFields = {
	displayName: "",
	email: "",
	password: "",
	confirmPassword: ""
}

const SignUpForm = () => {
	const dispatch = useDispatch();
	const [formFields, setFormFields] = useState(defaultFormFields);
	const { displayName, email, password, confirmPassword } = formFields;

	//const {setCurrentUser} = useContext(UserContext);

	//console.log(formFields);

	const handleChange = (event) => {
		const { name, value } = event.target;

		setFormFields({ ...formFields, [name]: value });
	}

	const handleSubmit = async (event) => {
		event.preventDefault();
		console.log("in handleSubmit");
		if (password !== confirmPassword) {
			alert("passwords do not match");
			return;
		}
		try {
			dispatch( signUpStart( email, password, displayName ) );
			// const { user } = await createAuthUserWithEmailAndPassword(email, password);
			// await createUserDocumentFromAuth(user, { displayName });
			resetFormFields();
		} catch (error) {
			switch(error.code){
				case 'auth/email-already-in-use':alert('incorrect password for email');break;
				case 'auth/user-not-found': alert('no user associated with this email'); break;
				case 'auth/invalid-credential': alert('invalid credentials'); break;
				default:console.log(error);
			}
			// if (error.code == 'auth/email-already-in-use') {
			// 	alert('Cannot create user, email already in use');
			// }
			console.log("sign-up form error", error)
		}
	}

	const resetFormFields = () => {
		setFormFields(defaultFormFields);
	}

	return (
		<SignUpContainer>
			<h2>Don't have an account</h2>
			<span>Sign up with your email and password</span>
			<form onSubmit={handleSubmit}>

				<FormInput label='Display Name' type="text" required onChange={handleChange} name="displayName" value={displayName} />

				<FormInput label='Email' type="email" required onChange={handleChange} name="email" value={email} />

				<FormInput label='Password' type="password" required onChange={handleChange} name="password" value={password} />

				<FormInput label='Confirm Password' type="password" required onChange={handleChange} name="confirmPassword" value={confirmPassword} />
				<Button type='submit' childeren='Sign Up'>Sign Up</Button>
			</form>
		</SignUpContainer>
	);

}

export default SignUpForm;