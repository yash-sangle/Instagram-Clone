import React, {useEffect} from "react";
import Layout from "./Layout";
import LoginPage from "./LoginPage";
import InstagramLoading from "./InstagramLoading";
import {useDispatch, useSelector} from "react-redux";
import {getLoginStatus, getUserProfile} from "./services/authService";
import {SET_LOGIN, SET_USER} from "./redux/features/auth/authSlice";
import {SET_LOADING} from "./redux/features/main/mainSlice";

function App() {

    const loading = useSelector((state) => state.main.loading)
    const dispatch = useDispatch();
    const checkLogin = useSelector((state) => state.auth.isLoggedIn)

    useEffect(() => {
        const init = async () => {
            dispatch(SET_LOADING(true));
            const status = await getLoginStatus();
            dispatch(SET_LOGIN(status));
            if (status) {
                const user = await getUserProfile();
                dispatch(SET_USER(user));
            }
            dispatch(SET_LOADING(false));
        };
        init();
    }, [dispatch]);

    return (
        <div>
            {loading ? <InstagramLoading/> : null}
            {checkLogin ?
                <Layout/>
                :
                <LoginPage/>
            }
        </div>
    );
}

export default App;
