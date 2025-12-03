
import { AlertInfo, AlertSuccess, AlertWarning, AlertDanger} from "@/components/alert";


const TestAlert = () => {
   return(
    <div className="m-10">
    <AlertInfo title="Alert Info">
        Ini adalah alert dengan tipe info
    </AlertInfo>
    <AlertSuccess title="Alert Success">
        Ini adalah alert dengan tipe Success
    </AlertSuccess>
    <AlertWarning title="Alert Warning">
        Ini adalah alert dengan tipe Warning
    </AlertWarning>
    <AlertDanger title="Alert Danger">
        Ini adalah alert dengan tipe Danger
    </AlertDanger>
</div>
)
}



export default TestAlert;

