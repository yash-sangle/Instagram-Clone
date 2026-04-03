import React, {useState} from 'react';
import instagram_logo from "./photos/Instagram_logo.svg.png"
import {loginUser, getLoginStatus} from "./services/authService";
import {useDispatch} from "react-redux";
import {SET_LOGIN, SET_USER} from "./redux/features/auth/authSlice";
import {getUserProfile} from "./services/authService";

function LoginPage() {
    const dispatch = useDispatch();
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [err, setErr] = useState("");

    const login = async (e) => {
        e.preventDefault();
        if (!userName || !password) {
            setErr("Please enter username and password.");
            return;
        }
        const data = await loginUser({ userName, password });
        if (!data.response) {
            const user = await getUserProfile();
            dispatch(SET_USER(user));
            dispatch(SET_LOGIN(true));
        } else {
            setErr(data.response.data.message);
        }
    };

    return (
        <div>
            <div className="login-page-main-area-container">
                <div>
                    <div><img className="login-page-instagram-logo" src={instagram_logo} alt="instagramLogo"/></div>
                    <form onSubmit={login}>
                        <div className="login-page-login-area">
                            <input onChange={e => setUserName(e.target.value)} type="text" id="username"
                                   style={{height: "36px", width: "268px", margin: "auto"}}
                                   placeholder="Username"/>
                            <input onChange={e => setPassword(e.target.value)} type="password" id="password"
                                   style={{height: "36px", width: "268px", margin: "auto", marginTop: "10px"}}
                                   placeholder="Password"/>
                            <div style={{marginRight: "45%", marginTop: "20px"}}>
                                <input type="checkbox" id="remember-me" name="remember-me"/>
                                <label htmlFor="remember-me"> Save login info</label>
                            </div>
                            <button type="submit" style={{
                                width: "268px", height: "32px", backgroundColor: "#4CB4F8",
                                color: "white", borderRadius: "10px", border: "none",
                                margin: "auto", marginTop: "-10px"
                            }}>
                                Login
                            </button>
                            <div style={{color: "red", marginTop: "8px"}}>{err}</div>
                            <div style={{
                                marginTop: "14px", padding: "8px 12px",
                                backgroundColor: "#f0f0f0", borderRadius: "8px",
                                fontSize: "13px", color: "#555", textAlign: "left"
                            }}>
                                <strong>Demo credentials:</strong><br/>
                                Username: <code>demo</code><br/>
                                Password: <code>demo123</code>
                            </div>
                        </div>
                    </form>
                </div>
                <div style={{display: "flex", flexDirection: "row", margin: "auto"}}>
                    <div>Don't have an account?</div>
                    <a href="/register" style={{color: "#4CB4F8", marginLeft: "5px", textDecoration: "none"}}>Sign up</a>
                </div>
            </div>
            <div className="login-page-bottom-area all-gray">
                <a href="https://about.meta.com/">Meta</a>
                <a href="https://about.instagram.com/">About</a>
                <a href="https://about.instagram.com/blog/">Blog</a>
                <a href="https://www.instagram.com/about/jobs/">Jobs</a>
                <a href="https://help.instagram.com/">Help</a>
                <a href="https://developers.facebook.com/docs/instagram">API</a>
                <a href="https://www.instagram.com/legal/privacy/">Privacy</a>
                <a href="https://www.instagram.com/legal/terms/">Terms</a>
                <a href="https://www.instagram.com/directory/profiles/">Top Accounts</a>
                <a href="https://www.instagram.com/explore/locations/">Location</a>
                <a href="https://www.instagram.com/web/lite/">Instagram Lite</a>
                <a href="https://www.facebook.com/help/instagram/261704639352628">Contact Uploading & Non-Users</a>
                <a href="https://about.meta.com/technologies/meta-verified/">Meta Verified</a>
            </div>
        </div>
    );
}

export default LoginPage;