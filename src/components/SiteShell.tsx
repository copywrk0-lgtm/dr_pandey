import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileActionBar from "@/components/layout/MobileActionBar";
export default function SiteShell({children}:{children:React.ReactNode}){return <><Header/>{children}<Footer/><MobileActionBar/></>}