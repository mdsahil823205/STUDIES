import { Virtuoso } from "react-virtuoso";

function VirtusoList({ data }) {
    console.log(data)
    return (
        <Virtuoso
        className=" hide-scroller border-2 p-2 overflow-x-hidden overflow-y-hidden"
            style={{ height: "80%"}}
            data={data}
            // totalCount={200}
            itemContent={(index,item) => {
                console.log(index,item)
                return (<div>Item {item}</div>)
            }}
        />
    );
}
export default VirtusoList