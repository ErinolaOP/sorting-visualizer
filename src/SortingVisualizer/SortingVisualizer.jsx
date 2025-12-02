import React from "react"; 
import './SortingVisualizer.css';
import { getMergeSortAnimations } from "../sortingAlgorithms/sortingAlgorithms";

//Value for animation speed
const ANIMATION_SPEED_MS = 3;

//Value for number of bars in array
const NUMBER_OF_ARRAY_BARS = 310;

export default class SortingVisualizer extends React.Component{
    constructor(props){
        super(props);

        this.state = {
            array: [],
        };
    }

    componentDidMount(){
        this.resetArray();
    }

    resetArray() {
        const array = [];
        for (let i =0; i<NUMBER_OF_ARRAY_BARS; i++){
            array.push(randomIntFromIntervals(5,730));
        }
        this.setState({array});
    }

    mergeSort() {
     const animations = getMergeSortAnimations(this.state.array);
 
     for (let i=0; i<animations.length; i++){
        const arrayBars = document.getElementsByClassName('array-bar');
        const isColorChange = i%3 !==2;
        if(isColorChange){
        const [barOneIdx, barTwoIdx] = animations[i];
        const barOneStyle = arrayBars[barOneIdx].style;
        const barTwoStyle = arrayBars[barTwoIdx].style;
        const color = i%3 === 0? 'red' : 'turquoise';
        setTimeout(() => {
             barOneStyle.backgroundColor = color;
            barTwoStyle.backgroundColor = color;
        }, i*ANIMATION_SPEED_MS);
    }
        else{
            setTimeout(() => {
                const [barOneIdx, newHeight] = animations[i];
                const barOneStyle = arrayBars[barOneIdx].style;
                // const tempHeight = barOneStyle.height;
                barOneStyle.height = `${newHeight}px`;
                // barTwoStyle.height = tempHeight;            
            }, i*ANIMATION_SPEED_MS)
        }
     }
    }

    //TO BE WORKED ON TS WEEK
    quickSort() {} 
    heapSort() {}
    bubbleSort() {}

    //to be fixed
    testSortingAlgorithms() {
        for(let i=0; i<100;i++){
            const array = [];
            const length = randomIntFromIntervals(1,1000);
        
        for(let i=0; i<length; i++){
            array.push(randomIntFromIntervals(-1000,1000));
        }
        const JavaScriptSortedArray = array.slice().sort((a,b) => a-b);
        const mergeSortedArray = getMergeSortAnimations(array.slice());
        console.log(arraysAreEqual(JavaScriptSortedArray, mergeSortedArray))
    }
    }

    render() {
        const {array} = this.state;

        return (
        <div className="array-container">
            {array.map((value, idx) => (
            <div className= "array-bar" 
            key={idx}
            style = {{height: `${value}px`}}></div> 
            ))}
            <br></br>
            <button onClick={() => this.resetArray()}>Generate New Array</button>
            <button onClick={() => this.mergeSort()}>Merge Sort</button>
            <button onClick={() => this.quickSort()}>Quick Sort</button>
            <button onClick={() => this.heapSort()}>Heap Sort</button>
            <button onClick={() => this.bubbleSort()}>Bubble Sort</button>
            <button onClick ={() => this.testSortingAlgorithms()}>Test Sorting Algorithm</button>
            </div>
        );
    }

}
function randomIntFromIntervals(min,max){
    //min and max included
    return Math.floor(Math.random() * (max - min + 1) + min);
}

function arraysAreEqual(arrayOne, arrayTwo){
    if(arrayOne.length!== arrayTwo.length){
        return false;
    }
    for(let i=0; i<arrayOne.length; i++){
    if(arrayOne[i] !== arrayTwo[i]){
        return false;
    } 
}
return true;
}
