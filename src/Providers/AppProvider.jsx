import AdminProvider from "./AdminProvider"
import UserProvider from "./UserProvider"

const AppProvider = ({children}) => {
  return (
    <UserProvider>
        <AdminProvider>
            {children}
        </AdminProvider>
    </UserProvider>
  )
}

export default AppProvider