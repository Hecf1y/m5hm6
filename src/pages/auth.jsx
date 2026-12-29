import { LoginForm } from "../components/login-form.jsx";
import { RegForm } from "../components/reg-form.jsx";
import { useAppSearchParams } from "../hooks/use-app-search-params.js";
import styles from "./auth.module.css";

export function Auth() {
  const { get } = useAppSearchParams();

  const page = get("page") || "login";

  //Формы регистрации/логина
  //Использовать объекты для гибкости
  const forms = {
    login: <LoginForm />,
    register: <RegForm />,
  };

  return <div className={styles.page}>{forms[page]}</div>;
}
