// principal #03373F
// secundario #17494C
// terciario #E4F0D2
// champions #CF9FB8
// of       #F7D7BB
// customer #04A45B
// service  #37ACB3

import HeaderLanding from "@/components/landing/HeaderLanding";
import MiniMenu from "@/components/landing/MiniMenu";
import PrincipalContent from "@/components/landing/PrincipalContex";
import QuickTour from "@/components/landing/QuickTour";
import { TopBanner } from "@/components/landing/TopBanner";

const LandingPage = () => {
    return (
        <div>
            <TopBanner />
            <MiniMenu />
            <HeaderLanding />
            <PrincipalContent />
            <QuickTour />
        </div>
    )
}

export default LandingPage;