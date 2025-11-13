import { useState } from "react";
import { useDispatch } from "react-redux";

import { signInWithGooglePopup, createUserDocumentFromAuth,signInAuthWithEmailAndPassword } from "../../utils/firebase/firebase.utils";
import FormInput from "../form-input/form-input.component";
import  {SignInContainer,ButtonsContainer} from'./sign-in-form.styles';
import Button, { BUTTON_TYPE_CLASSES } from "../button/button.component";
import { googleSignInStart, emailSignInStart} from "../../store/user/user.action";

//import { UserContext } from "../../context/user.context";

const defaultFormFields = {
	email: "",
	password: "",
}

const SignInForm = () => {
	const dispatch = useDispatch();
	const [formFields, setFormFields] = useState(defaultFormFields);
	const { email, password } = formFields;

	//const {setCurrentUser} = useContext(UserContext);

	//console.log(formFields);

	const handleChange = (event) => {
		const { name, value } = event.target;

		setFormFields({ ...formFields, [name]: value });
	}

	const signInWithGoogle = async() =>{
		dispatch(googleSignInStart());
		//await signInWithGooglePopup();
		//createUserDocumentFromAuth(user)
	}

	const handleSubmit = async (event) => {
		event.preventDefault();
		try {
			dispatch( emailSignInStart( email, password ) );
			//const { user } = await signInAuthWithEmailAndPassword(email,password);
			
			//setCurrentUser(user);
			resetFormFields();
		} catch (error) {
			switch(error.code){
				case 'auth/wrong-password':alert('incorrect password for email');break;
				case 'auth/user-not-found': alert('no user associated with this email'); break;
				case 'auth/invalid-credential': alert('invalid credentials'); break;
				default:console.log(error);
			}
		}
	}

	const resetFormFields = () => {
		setFormFields(defaultFormFields);
	}

	return (
		<SignInContainer>
			<h2> Already have an account?</h2>
			<span>Sign in with your email and password</span>
			<form onSubmit={handleSubmit}>
				<FormInput label='Email' type="email" required onChange={handleChange} name="email" value={email} />

				<FormInput label='Password' type="password" required onChange={handleChange} name="password" value={password} />
				<ButtonsContainer>
					<Button type='submit' childeren='Sign In'>Sign In</Button>
					<Button buttonType = {BUTTON_TYPE_CLASSES.google} type="button" onClick={signInWithGoogle}>Google Sign In</Button>
				</ButtonsContainer>
			</form>
		</SignInContainer>
	);

}

export default SignInForm;