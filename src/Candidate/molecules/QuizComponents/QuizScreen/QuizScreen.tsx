import React from "react";

// import Backdrop from "../Backdrop";
// import Button from "../../atoms/Button";
// import AuthenticationModal from "../AuthenticationModal";
// import styles from "./QuizScreen.module.css";
// import { QuizScreenType } from "./QuizScreen.type";
// import { appURL } from "../../services/connection";

// interface NewObjectType {
//   [key: number]: string;
// }

// function QuizScreen(props: QuizScreenType): JSX.Element {
function QuizScreen(): JSX.Element {
  // const {
  //   questiondata,
  //   duration,
  //   getResultsValue,
  //   userLearningObjectiveId,
  //   currentScore,
  //   currentStatus,
  //   coinReward,
  //   closeQuiz,
  //   // userTotalScore,
  //   // setTotalScore,
  //   mainPassMark,
  //   gameOver,
  //   setGameOver,
  //   getTotalScore,
  //   getTotalBadge,
  //   getTotalCoin,
  //   getUserPosition,
  //   objectiveState,
  //   numberAttempt,
  //   setShowRetry,
  //   learningJourney,
  // } = props;

  // const s = 60;
  // const [track, setTrack] = useState<number>(0);
  // const [track1, setTrack1] = useState<number>(1);
  // const [ob, setob] = useState<NewObjectType>({});
  // const [minutes, setMinutes] = useState(duration - 1);
  // const [seconds, setSeconds] = useState(59);
  // const [ques, setQues] = useState(track);
  // const [showModal, setShowModal] = useState(false);
  // const [popupHeading, setPopupHeading] = useState("");

  // const [box1, setBox1] = useState(false);
  // const [box2, setBox2] = useState(false);
  // const [box3, setBox3] = useState(false);
  // const [box4, setBox4] = useState(false);

  // const checkRadioButton2 = (boxValue: string) => {
  //   if (boxValue === "box1") {
  //     setBox1(true);
  //     setBox2(false);
  //     setBox3(false);
  //     setBox4(false);
  //   } else if (boxValue === "box2") {
  //     setBox1(false);
  //     setBox2(true);
  //     setBox3(false);
  //     setBox4(false);
  //   } else if (boxValue === "box3") {
  //     setBox1(false);
  //     setBox2(false);
  //     setBox3(true);
  //     setBox4(false);
  //   } else if (boxValue === "box4") {
  //     setBox1(false);
  //     setBox2(false);
  //     setBox3(false);
  //     setBox4(true);
  //   }
  // };

  // const resetCheckValues = () => {
  //   setBox1(false);
  //   setBox2(false);
  //   setBox3(false);
  //   setBox4(false);
  // };

  // /* const getCoinEarned = (score: number) => {
  //   let coin = 0;
  //   if (score >= 90 && score <= 100) {
  //     coin = 3;
  //   }
  //   return coin;
  // }; */

  // const evaluate = (result: any[] | NewObjectType) => {
  //   let correct = 0;
  //   let wrong = 0;
  //   let newObjState = "";
  //   questiondata.forEach((item, index) => {
  //     if (result[index] === item.correct_option) {
  //       correct += 1;
  //     } else {
  //       wrong += 1;
  //     }
  //   });
  //   const total = questiondata.length;
  //   const score = Math.round((correct / total) * 100);
  //   // const coinEarned = getCoinEarned(score);  getResultsValue(score, coinReward, correct, wrong);
  //   getResultsValue(score, correct, wrong);

  //   let status = "";
  //   function submit() {
  //     const attempts = numberAttempt + 1;
  //     const data = {
  //       progress_status: status,
  //       score,
  //       stars: 3,
  //       attempts,
  //       coins_earned: coinReward,
  //       right_quiz_answers: correct,
  //       wrong_quiz_answers: wrong,
  //     };
  //     // console.log("testing journey",learningJourney)
  //     if (learningJourney === "FIRST") {
  //       newObjState = "learning_objectives";
  //     } else {
  //       newObjState = objectiveState;
  //       // "user-module/update"
  //     }

  //     // console.log("update score",`${appURL}/${newObjState}/${userLearningObjectiveId}`);
  //     axios
  //       .post(`${appURL}/${newObjState}/${userLearningObjectiveId}`, data)
  //       .then((res) => {
  //         if (res.status === 200) {
  //           getTotalScore();
  //           getTotalBadge();
  //           getTotalCoin();
  //           getUserPosition();
  //         }
  //       })
  //       .catch((err) => {
  //         console.log("error recieved", err);
  //       });
  //   }

  //   if (
  //     !(currentStatus === "COMPLETED" && score < mainPassMark) ||
  //     (currentStatus === "COMPLETED" && score < currentScore)
  //   ) {
  //     if (score < mainPassMark) {
  //       status = "IN PROGRESS";
  //       setShowRetry(true);
  //       submit();
  //     } else {
  //       status = "COMPLETED";
  //       submit();
  //     }
  //   }
  // };

  // function displayTimeOut() {
  //   setGameOver(true);
  //   setTimeout(() => {
  //     setGameOver(false);
  //     closeQuiz();
  //   }, 3000);
  // }

  // const closeBackDrop = () => {
  //   setGameOver(false);
  //   closeQuiz();
  // };

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     if (minutes !== 0 || seconds !== 0) {
  //       if (seconds === s) {
  //         setMinutes((prevCounter) => prevCounter - 1);
  //       }
  //       if (seconds === 0) {
  //         setSeconds(s);
  //         setMinutes((prevCounter) => prevCounter - 1);
  //       }
  //       setSeconds((prevCounter) => prevCounter - 1);
  //     }

  //     if (minutes === 0 && seconds === 0) {
  //       displayTimeOut();
  //       evaluate(ob);
  //     }
  //   }, 1000);

  //   return () => {
  //     clearInterval(interval);
  //   };
  // }, [seconds]);

  // const next = () => {
  //   setTrack(track + 1);
  //   setQues(track + 1);
  //   resetCheckValues();
  //   if (ob[track + 1] === "option_1") {
  //     checkRadioButton2("box1");
  //   } else if (ob[track + 1] === "option_2") {
  //     checkRadioButton2("box2");
  //   } else if (ob[track + 1] === "option_3") {
  //     checkRadioButton2("box3");
  //   } else if (ob[track + 1] === "option_4") {
  //     checkRadioButton2("box4");
  //   }

  //   setTrack1(track1 + 1);
  // };
  // const prev = () => {
  //   if (track > 0) {
  //     setTrack(track - 1);
  //     setQues(track - 1);
  //     resetCheckValues();
  //     if (ob[track - 1] === "option_1") {
  //       checkRadioButton2("box1");
  //     } else if (ob[track - 1] === "option_2") {
  //       checkRadioButton2("box2");
  //     } else if (ob[track - 1] === "option_3") {
  //       checkRadioButton2("box3");
  //     } else if (ob[track - 1] === "option_4") {
  //       checkRadioButton2("box4");
  //     }

  //     if (track1 > 0) {
  //       setTrack1(track1 - 1);
  //     }
  //   }
  // };

  // const trackAnswerF = (evt: any, track2: number, op: string) => {
  //   const newObj: NewObjectType = {};
  //   newObj[track2] = op;
  //   setob({
  //     ...ob,
  //     ...newObj,
  //   });
  // };

  // const closeModal = () => {
  //   setShowModal(false);
  // };

  // const getAuthenticationModalMessage = (title: string) => {
  //   if (title === "Ready to Submit?") {
  //     return (
  //       <div>
  //         <div>Are you sure you want to submit you test now</div>
  //         <div className="mt-8 flex flex-row gap-x-2 justify-between phone:px-2">
  //           <Button
  //             variant="primary"
  //             color="deepOrangeSecondary"
  //             onClick={() => {
  //               setShowModal(false);
  //             }}
  //           >
  //             <span className="w-full text-center text-sm">No</span>
  //           </Button>
  //           <Button
  //             variant="primary"
  //             color="deepOrange"
  //             onClick={() => {
  //               evaluate(ob);

  //               closeQuiz();
  //             }}
  //           >
  //             <span id="confirmSubmit" className="w-full text-center text-sm">
  //               Continue
  //             </span>
  //           </Button>
  //         </div>
  //       </div>
  //     );
  //   }
  //   return <div>Please try again</div>;
  // };

  // return (
  //   <div className={styles.frame}>
  //     <div className={styles.innerFrame}>
  //       {showModal && (
  //         <Backdrop>
  //           <AuthenticationModal
  //             topHeading={popupHeading}
  //             closeModal={closeModal}
  //           >
  //             {getAuthenticationModalMessage(popupHeading)}
  //           </AuthenticationModal>
  //         </Backdrop>
  //       )}
  //       {gameOver === true ? (
  //         <Backdrop closeModal={closeBackDrop}>
  //           <div className={styles.gameOverFrame}>
  //             <div className={styles.gameOverFrameInner}>
  //               <div className={styles.timeUpFrame}>Time Up!</div>
  //             </div>
  //           </div>
  //         </Backdrop>
  //       ) : null}

  //       <div className={styles.topArea}>
  //         <span>Crest Quiz</span>
  //         <span className={styles.topQuestionArea} id="quizQuestionSize">
  //           Question {track + 1} of {questiondata.length}
  //         </span>
  //       </div>

  //       <div className={styles.quizAreaOutter}>
  //         <div className={styles.quizAreaInner}>
  //           <div className={styles.leftPane}>
  //             <div className={styles.textStyle1}>Question {track + 1}</div>
  //             <div className={styles.questionStyle}>
  //               {questiondata[ques].question}
  //             </div>
  //             <div className="mt-4 font-bold text-crest-red-dark">
  //               Category: {questiondata[ques].category}
  //             </div>
  //           </div>
  //           <div className={styles.rightPane}>
  //             <div className={styles.timerArea}>
  //               <span className={styles.timeLeft}>Time left</span>
  //               <div className={styles.timerStyle}>
  //                 <span className={styles.timer1}>
  //                   {("0" + minutes).slice(-2)}:{("0" + seconds).slice(-2)}
  //                 </span>
  //                 <span className={styles.timer2}>minutes</span>
  //               </div>
  //             </div>
  //             <div className={styles.optionFrame}>
  //               <div className="w-[80%] phone:w-[90%]">
  //                 <div
  //                   className="quizQuestionStyle1"
  //                   id={questiondata[track].option_is_boolean + ""}
  //                 />
  //                 {questiondata[track].option_is_boolean === true ? (
  //                   <div className={styles.optionFrameInner}>
  //                     <div
  //                       className={styles.questionOptionFrame}
  //                       role="button"
  //                       id="booleanTrue1"
  //                       tabIndex={0}
  //                       onKeyDown={() => {}}
  //                       onClick={(evt) => {
  //                         checkRadioButton2("box1");
  //                         trackAnswerF(evt, track, "option_1");
  //                       }}
  //                     >
  //                       <input
  //                         type="radio"
  //                         name="quiz"
  //                         checked={box1}
  //                         className="w-[5%] h-5"
  //                       />
  //                       <span className="ml-2 w-[95%]">
  //                         {questiondata[ques].option_1}
  //                       </span>
  //                     </div>
  //                     <div
  //                       className={styles.questionOptionFrame}
  //                       role="button"
  //                       tabIndex={0}
  //                       id="booleanTrue2"
  //                       onKeyDown={() => {}}
  //                       onClick={(evt) => {
  //                         checkRadioButton2("box2");
  //                         trackAnswerF(evt, track, "option_2");
  //                       }}
  //                     >
  //                       <input
  //                         type="radio"
  //                         name="quiz"
  //                         checked={box2}
  //                         className="w-[5%] h-5"
  //                       />
  //                       <span className="ml-2 w-[95%]">
  //                         {questiondata[ques].option_2}
  //                       </span>
  //                     </div>
  //                   </div>
  //                 ) : (
  //                   <div className={styles.optionFrameInner}>
  //                     <div
  //                       className={styles.questionOptionFrame}
  //                       role="button"
  //                       tabIndex={0}
  //                       id="booleanFalse1"
  //                       onKeyDown={() => {}}
  //                       onClick={(evt) => {
  //                         checkRadioButton2("box1");
  //                         trackAnswerF(evt, track, "option_1");
  //                       }}
  //                     >
  //                       <input
  //                         type="radio"
  //                         name="quiz"
  //                         checked={box1}
  //                         className="w-[4%] h-5"
  //                       />
  //                       <div className="ml-2 w-[96%]">
  //                         {questiondata[ques].option_1}
  //                       </div>
  //                     </div>
  //                     <div
  //                       className={styles.questionOptionFrame}
  //                       role="button"
  //                       tabIndex={0}
  //                       id="booleanFalse2"
  //                       onKeyDown={() => {}}
  //                       onClick={(evt) => {
  //                         checkRadioButton2("box2");
  //                         trackAnswerF(evt, track, "option_2");
  //                       }}
  //                     >
  //                       <input
  //                         type="radio"
  //                         name="quiz"
  //                         checked={box2}
  //                         className="w-[4%] h-5"
  //                       />
  //                       <span className="ml-2 w-[96%]">
  //                         {questiondata[ques].option_2}
  //                       </span>
  //                     </div>
  //                     <div
  //                       className={styles.questionOptionFrame}
  //                       role="button"
  //                       tabIndex={0}
  //                       id="booleanFalse3"
  //                       onKeyDown={() => {}}
  //                       onClick={(evt) => {
  //                         checkRadioButton2("box3");
  //                         trackAnswerF(evt, track, "option_3");
  //                       }}
  //                     >
  //                       <input
  //                         type="radio"
  //                         name="quiz"
  //                         checked={box3}
  //                         className="w-[4%] h-5"
  //                       />
  //                       <span className="ml-2 w-[96%]">
  //                         {questiondata[ques].option_3}
  //                       </span>
  //                     </div>
  //                     <div
  //                       className={styles.questionOptionFrame}
  //                       role="button"
  //                       tabIndex={0}
  //                       id="booleanFalse4"
  //                       onKeyDown={() => {}}
  //                       onClick={(evt) => {
  //                         checkRadioButton2("box4");
  //                         trackAnswerF(evt, track, "option_4");
  //                       }}
  //                     >
  //                       <input
  //                         type="radio"
  //                         name="quiz"
  //                         checked={box4}
  //                         className="w-[4%] h-5"
  //                       />
  //                       <span className="ml-2 w-[96%]">
  //                         {questiondata[ques].option_4}
  //                       </span>
  //                     </div>
  //                   </div>
  //                 )}

  //                 <div className={styles.buttonArea}>
  //                   <span className="mr-10 phone:mr-8">
  //                     {track <= 0 ? null : (
  //                       <Button
  //                         variant="primary"
  //                         color="deepOrangeSecondary"
  //                         onClick={() => {
  //                           if (track > 0) {
  //                             prev();
  //                           }
  //                         }}
  //                       >
  //                         <p className="px-4 text-sm">Previous</p>
  //                       </Button>
  //                     )}
  //                   </span>
  //                   <span>
  //                     {track + 1 === questiondata.length ? (
  //                       <Button
  //                         variant="primary"
  //                         color="deepOrange"
  //                         onClick={() => {
  //                           setPopupHeading("Ready to Submit?");
  //                           setShowModal(true);
  //                         }}
  //                       >
  //                         <p className=" text-sm" id="submitQuestion">
  //                           {" "}
  //                           Submit
  //                         </p>
  //                       </Button>
  //                     ) : (
  //                       <Button
  //                         variant="primary"
  //                         color="deepOrange"
  //                         onClick={() => {
  //                           next();
  //                         }}
  //                       >
  //                         <p className=" text-sm" id="nextQuestion">
  //                           Next Question
  //                         </p>
  //                       </Button>
  //                     )}
  //                   </span>
  //                 </div>
  //               </div>
  //             </div>
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   </div>
  // );

  return <div />;
}

export default QuizScreen;
