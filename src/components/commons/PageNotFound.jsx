import {NoData} from "neetoui";

const PageNotFound = () =>(
    <div className="flex h-screen w-full items-center justify-center">
        <NoData title="The page you are looking for does not exist." 
        primaryButtonProps={{
            label: "Back to home",
            className:"bg-neutral-800 hover:bg-neutral-950",
            to:"/",
        }}
        />
    </div>
);

export default PageNotFound;