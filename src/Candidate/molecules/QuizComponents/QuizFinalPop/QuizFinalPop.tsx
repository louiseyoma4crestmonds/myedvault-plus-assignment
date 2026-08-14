// import Image from "next/image";
// import axios from "axios";
// import Router from "next/router";

// import Button from "@/atoms/Button";
// import { QuizFinalPopType } from "./QuizFinalPop.type";
// import styles from "./QuizFinalPop.module.css";
// import { appURL } from "../../services/connection";

// function QuizFinalPop(props: QuizFinalPopType): JSX.Element {
function QuizFinalPop(): JSX.Element {
  // const {
  //   userGroup,
  //   currentQuizScore,
  //   currentQuizCoin,
  //   currentCorrectScore,
  //   currentWrongScore,
  //   totalScore,
  //   userNextLearningObjectiveId,
  //   setScreenPhase,
  //   quizTitle,
  //   questionSize,
  //   mainPassMark,
  //   refreshPage,
  //   lastObjective,
  //   objectiveState,
  //   updateNextObjective,
  //   currentObjectiveIdUpdate,
  //   mainNextObjectiveIdUpdate,
  //   lastObjectiveIdUpdate,
  //   learningJourney,
  // } = props;

  // function submitStatus() {
  //   if (lastObjective === true) {
  //     setScreenPhase("congratulations");

  //     if (updateNextObjective) {
  //       const data = {
  //         progress_status: "IN PROGRESS",
  //       };
  //       axios
  //         .post(
  //           `${appURL}/${objectiveState}/${userNextLearningObjectiveId}`,
  //           data
  //         )
  //         .then((res) => {
  //           if (res.status === 200) {
  //             if (userGroup === "FREE") {
  //               Router.replace("/dashboard");
  //             } else {
  //               // refreshPage();
  //             }
  //           }
  //         })
  //         .catch(() => {});

  //       const data2 = {
  //         progress_status: "COMPLETED",
  //       };
  //       const data3 = {
  //         progress_status: "IN PROGRESS",
  //       };
  //       axios
  //         .post(
  //           `${appURL}/learning_objectives/${currentObjectiveIdUpdate}`,
  //           data2
  //         )
  //         .then((res) => {
  //           if (res.status === 200) {
  //             if (userGroup === "FREE") {
  //               Router.replace("/dashboard");
  //             } else {
  //               // refreshPage();
  //             }
  //           }
  //         })
  //         .catch(() => {});

  //       axios
  //         .post(
  //           `${appURL}/learning_objectives/${mainNextObjectiveIdUpdate}`,
  //           data3
  //         )
  //         .then((res) => {
  //           if (res.status === 200) {
  //             if (userGroup === "FREE") {
  //               Router.replace("/dashboard");
  //             } else {
  //               // refreshPage();
  //             }
  //           }
  //         })
  //         .catch(() => {});
  //     } else {
  //       const data2 = {
  //         progress_status: "COMPLETED",
  //       };
  //       axios
  //         .post(`${appURL}/learning_objectives/${lastObjectiveIdUpdate}`, data2)
  //         .then((res) => {
  //           if (res.status === 200) {
  //             if (userGroup === "FREE") {
  //               Router.replace("/dashboard");
  //             } else {
  //               // refreshPage();
  //             }
  //           }
  //         })
  //         .catch(() => {});

  //       axios
  //         .post(
  //           `${appURL}/user-module/update/${currentObjectiveIdUpdate}`,
  //           data2
  //         )
  //         .then((res) => {
  //           if (res.status === 200) {
  //             if (userGroup === "FREE") {
  //               Router.replace("/dashboard");
  //             } else {
  //               // refreshPage();
  //             }
  //           }
  //         })
  //         .catch(() => {});
  //     }
  //   } else {
  //     const dataT = {
  //       progress_status: "COMPLETED",
  //     };

  //     axios
  //       .post(`${appURL}/user-module/update/${currentObjectiveIdUpdate}`, dataT)
  //       .then((res) => {
  //         if (res.status === 200) {
  //           if (userGroup === "FREE") {
  //             Router.replace("/dashboard");
  //           } else {
  //             // refreshPage();
  //           }
  //         }
  //       })
  //       .catch(() => {});

  //     const data = {
  //       progress_status: "IN PROGRESS",
  //     };
  //     axios
  //       .post(
  //         `${appURL}/${objectiveState}/${userNextLearningObjectiveId}`,
  //         data
  //       )
  //       .then((res) => {
  //         if (res.status === 200) {
  //           if (userGroup === "FREE") {
  //             Router.replace("/dashboard");
  //           } else {
  //             refreshPage();
  //           }
  //         }
  //       })
  //       .catch(() => {});

  //     if (updateNextObjective) {
  //       const data2 = {
  //         progress_status: "COMPLETED",
  //       };
  //       const data3 = {
  //         progress_status: "IN PROGRESS",
  //       };
  //       axios
  //         .post(
  //           `${appURL}/learning_objectives/${currentObjectiveIdUpdate}`,
  //           data2
  //         )
  //         .then((res) => {
  //           if (res.status === 200) {
  //             if (userGroup === "FREE") {
  //               Router.replace("/dashboard");
  //             } else {
  //               refreshPage();
  //             }
  //           }
  //         })
  //         .catch(() => {});

  //       axios
  //         .post(
  //           `${appURL}/learning_objectives/${mainNextObjectiveIdUpdate}`,
  //           data3
  //         )
  //         .then((res) => {
  //           if (res.status === 200) {
  //             if (userGroup === "FREE") {
  //               Router.replace("/dashboard");
  //             } else {
  //               refreshPage();
  //             }
  //           }
  //         })
  //         .catch(() => {});
  //     }
  //   }
  // }

  // const userFailed = () => {
  //   setScreenPhase("");
  // };

  // const finish = () => {
  //   if (Number(currentQuizScore) < mainPassMark) {
  //     userFailed();
  //   } else {
  //     submitStatus();
  //   }
  // };

  // return (
  //   <div className={styles.frame}>
  //     <div className={styles.leftPane}>
  //       <img
  //         src="/icons/QuizIntroTop.svg"
  //         alt=""
  //         className={styles.imageStyl1}
  //       />
  //       <div className={styles.leftInnerFrame}>
  //         <Image
  //           src="/icons/QuizCongratIcon.svg"
  //           alt=""
  //           width={300}
  //           height={300}
  //         />
  //       </div>
  //       <img
  //         src="/icons/QuizIntroBottom.svg"
  //         alt=""
  //         className={styles.imageStyl1}
  //       />
  //     </div>
  //     <div className={styles.rightPane}>
  //       <div className={styles.rightPaneInner}>
  //         <div className={styles.topArea}>
  //           {Number(currentQuizScore) < mainPassMark ? (
  //             <div>
  //               <div className="w-full mt-4 font-bold text-4xl flex justify-center text-crest-black">
  //                 Sorry
  //               </div>
  //               <div className="w-full flex justify-center font-medium text-xl mt-2 opacity-50">
  //                 You Failed the quiz
  //               </div>
  //             </div>
  //           ) : (
  //             <div>
  //               <div className="w-full flex justify-center">
  //                 <img
  //                   src="/icons/CongratulationsFinal.svg"
  //                   alt=""
  //                   className="w-46 h-10 mt-4"
  //                 />
  //               </div>
  //               <div className="w-full flex justify-center font-medium text-xl mt-2 opacity-50">
  //                 You passed the quiz
  //               </div>
  //             </div>
  //           )}
  //         </div>
  //         <div className={styles.lineRule} />
  //         <div className={styles.middleArea}>
  //           <div className={styles.middleLeft}>
  //             <div className={styles.textStyle1}>Quiz Summary</div>
  //             <div className={styles.textStyle2}>{quizTitle}</div>
  //           </div>
  //           <div className={styles.middleRight}>
  //             <Image src="/icons/CrestBadge2.svg" width={40} height={40} />
  //           </div>
  //         </div>
  //         <div className={styles.middleArea2}>
  //           <div className={styles.middleArea2Slice}>
  //             <div className={styles.textStyle3} id="currentScore">
  //               {currentQuizScore}
  //             </div>
  //             <div className={styles.textStyle4}>Quiz score</div>
  //           </div>
  //           <div className={styles.middleArea2SliceB}>
  //             <span>
  //               <div className={styles.textStyle3a}>
  //                 {Number(currentQuizScore) < mainPassMark
  //                   ? "0"
  //                   : currentQuizCoin}
  //               </div>
  //               <div className={styles.textStyle4}>Crest coins</div>
  //             </span>
  //           </div>
  //           <div className={`${styles.middleArea2Slice} pl-6 phone:pl-2`}>
  //             <div className={styles.textStyle3}> {totalScore}</div>
  //             <div className={styles.textStyle4}>Total score</div>
  //           </div>
  //         </div>
  //         <div className={styles.bottomArea}>
  //           <div>Out of {questionSize} Questions</div>
  //           <div className="w-full flex justify-between mt-4 phone:flex-col">
  //             <div>
  //               <div className="flex flex-row">
  //                 <Image
  //                   src="/icons/tickBlue1.svg"
  //                   alt=""
  //                   width={15}
  //                   height={15}
  //                 />
  //                 <div className="ml-2 text-green-700">
  //                   You got {currentCorrectScore} correctly
  //                 </div>
  //               </div>
  //               <div className="flex flex-row mt-2">
  //                 <Image src="/icons/tickRed1.svg" width={15} height={15} />
  //                 <div className="ml-2 text-red-500">
  //                   You failed {currentWrongScore}
  //                 </div>
  //               </div>
  //             </div>
  //             <div className="w-auto h-auto phone:invisible phone:w-0 phone:h-0 ">
  //               <Button
  //                 variant="primary"
  //                 color="deepOrange"
  //                 onClick={() => {
  //                   finish();
  //                 }}
  //               >
  //                 {Number(currentQuizScore) < mainPassMark ? (
  //                   <p id="repeatTest">Try Objective Again</p>
  //                 ) : (
  //                   <p id="passToNext">
  //                     {lastObjective === true && learningJourney !== "FIRST"
  //                       ? "  Finish  "
  //                       : " Next Objective "}
  //                   </p>
  //                 )}
  //               </Button>
  //             </div>
  //             <div className="invisible w-0 h-0 phone:visible phone:mt-4 phone:w-auto">
  //               <Button
  //                 variant="primary"
  //                 color="deepOrange"
  //                 width="full"
  //                 onClick={() => {
  //                   finish();
  //                   //  closeCongrat();
  //                 }}
  //               >
  //                 {Number(currentQuizScore) < mainPassMark ? (
  //                   <p className="invisible w-0 h-0 phone:w-full phone:h-auto phone:visible">
  //                     Try Objective Again
  //                   </p>
  //                 ) : (
  //                   <p className="invisible w-0 h-0 phone:w-full phone:h-auto phone:visible">
  //                     {lastObjective === true && learningJourney !== "FIRST"
  //                       ? "  Finish  "
  //                       : " Next Objective "}
  //                   </p>
  //                 )}
  //               </Button>
  //             </div>
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   </div>
  // );

  return <div />;
}
export default QuizFinalPop;
