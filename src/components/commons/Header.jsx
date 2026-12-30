import {LeftArrow} from "neetoicons";
import {Typography} from "neetoui";
import {useHistory} from "react-router-dom";

const Header = ({title,backButton=true})=>{
    const history = useHistory();

    return(
        <div className="m-2">
            <div className="flex items-center">
                {backButton && (
                    <LeftArrow
                       className="cursor-pointer hover:neeto-ui-bg-gray-400 neeto-ui-rounded-full mr-6"
                       onClick={history.goBack}
                    />
                )}
                <Typography style="h1" weight="semibold">{title}</Typography>
            </div>
        </div>
    );
};

export default Header;