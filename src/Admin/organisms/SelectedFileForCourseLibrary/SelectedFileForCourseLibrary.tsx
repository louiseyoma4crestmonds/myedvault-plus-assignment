import { useRef } from "react";
import Image from "next/image";
import { SelectedFileProps } from "./SelectedFileForCourseLibrary.types";

function SelectedFileForCourseLibrary(props: SelectedFileProps): JSX.Element {
  const {
    type,
    fileSize,
    fileName,
    progress = 0,
    handleFileChange,
    handleDelete,
    handleClick,
    timeLeft = 0,
    showTitle = true,
    alreadyUploaded,
    required = false,
    showCancelButton = true,
    uploading = false,
  } = props;

  const fileInputRef = useRef<HTMLInputElement>(null);

  console.log("UPLOADING>>>>>", fileName);

  return (
    <div>
      {showTitle ? <div className="text-base">Selected File</div> : ""}

      <div
        className={`p-4 border border-1 ${
          uploading ? " border-blue500" : " border-black900"
        } border-dashed rounded-lg`}
      >
        <div className="w-full flex phone:flex-col phone:gap-y-2 justify-between">
          <div className="w-full  flex  gap-x-2">
            <div className="">
              <div className="w-12 h-12 px-0.5 pt-1 pb-0.5 bg-black100 border rounded">
                {type ? (
                  type.startsWith("image") ? (
                    <div className="">
                      <svg
                        width="42"
                        height="36"
                        viewBox="0 0 42 42"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M10.5 0C9.05625 0 7.875 1.18125 7.875 2.625V39.375C7.875 40.8187 9.05625 42 10.5 42H36.75C38.1938 42 39.375 40.8187 39.375 39.375V10.5L28.875 0H10.5Z"
                          fill="#E2E5E7"
                        />
                        <path
                          d="M31.5 10.5H39.375L28.875 0V7.875C28.875 9.31875 30.0562 10.5 31.5 10.5Z"
                          fill="#B0B7BD"
                        />
                        <path
                          d="M39.375 18.375L31.5 10.5H39.375V18.375Z"
                          fill="#CAD1D8"
                        />
                        <path
                          d="M34.125 34.125C34.125 34.8469 33.5344 35.4375 32.8125 35.4375H3.9375C3.21562 35.4375 2.625 34.8469 2.625 34.125V21C2.625 20.2781 3.21562 19.6875 3.9375 19.6875H32.8125C33.5344 19.6875 34.125 20.2781 34.125 21V34.125Z"
                          fill="#A066AA"
                        />
                        <path
                          d="M9.40039 24.8678C9.40039 23.9858 10.7864 23.9858 10.7864 24.8678V29.0127V30.8077C10.7864 31.19 10.4764 31.5 10.094 31.5C9.71168 31.5 9.4017 31.19 9.4017 30.8077V29.0127V24.8678H9.40039Z"
                          fill="white"
                        />
                        <path
                          d="M12.7871 24.8365H12.7884V30.7764C12.7884 31.1588 13.0984 31.4688 13.4808 31.4688C13.8631 31.4688 14.1731 31.1588 14.1731 30.7764V26.8701L15.5309 28.6086C15.9313 29.1212 16.7068 29.1212 17.1071 28.6086L18.474 26.8585V30.7764C18.474 31.1588 18.7839 31.4688 19.1663 31.4688C19.5487 31.4688 19.8587 31.1588 19.8587 30.7764V25.0102V24.8365C19.8587 24.081 18.8416 23.9727 18.55 24.5116L16.319 27.3681L14.1104 24.5403C13.8398 23.9691 12.7871 24.0679 12.7871 24.8365Z"
                          fill="white"
                        />
                        <path
                          d="M27.7034 30.6928C26.9579 31.3123 26.0444 31.5748 25.1217 31.5748C22.9167 31.5748 21.3535 30.3161 21.3535 27.8171C21.3535 25.6987 23.002 24.0515 25.2149 24.0515C26.0444 24.0515 26.9566 24.3337 27.6076 24.9742C28.2468 25.6029 27.3241 26.5374 26.6954 25.9822C26.3069 25.6042 25.7609 25.3207 25.2149 25.3207C23.9457 25.3207 22.7185 26.3379 22.7185 27.8171C22.7185 29.3711 23.7462 30.3161 25.1217 30.3161C25.7609 30.3161 26.3069 30.1258 26.6954 29.8436V28.5534H25.1217C24.1872 28.5534 24.2817 27.2724 25.1217 27.2724H27.2204C27.6089 27.2724 27.9646 27.5664 27.9646 27.8919V30.1271C27.9646 30.3161 27.8819 30.492 27.7034 30.6928Z"
                          fill="white"
                        />
                        <path
                          d="M32.8125 35.4375H7.875V36.75H32.8125C33.5344 36.75 34.125 36.1594 34.125 35.4375V34.125C34.125 34.8469 33.5344 35.4375 32.8125 35.4375Z"
                          fill="#CAD1D8"
                        />
                      </svg>
                    </div>
                  ) : type.startsWith("video") ? (
                    <div className="">
                      <svg
                        width="42"
                        height="36"
                        viewBox="0 0 42 42"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M10.5 0C9.05625 0 7.875 1.18125 7.875 2.625V39.375C7.875 40.8187 9.05625 42 10.5 42H36.75C38.1938 42 39.375 40.8187 39.375 39.375V10.5L28.875 0H10.5Z"
                          fill="#E2E5E7"
                        />
                        <path
                          d="M31.5 10.5H39.375L28.875 0V7.875C28.875 9.31875 30.0562 10.5 31.5 10.5Z"
                          fill="#B0B7BD"
                        />
                        <path
                          d="M39.375 18.375L31.5 10.5H39.375V18.375Z"
                          fill="#CAD1D8"
                        />
                        <rect
                          x="2.64258"
                          y="19.7095"
                          width="31.4667"
                          height="15.7067"
                          rx="1.33333"
                          fill="#FC4409"
                        />
                        <path
                          d="M7.89897 30.8972C7.38447 30.8972 6.93158 30.558 6.78692 30.0642L5.30086 24.9921C5.17198 24.5522 5.50181 24.1119 5.96019 24.1119C6.27438 24.1119 6.54854 24.325 6.62602 24.6295L7.42297 27.7612L7.86993 29.7149C7.87327 29.7295 7.88626 29.7399 7.90124 29.7399C7.91628 29.7399 7.92931 29.7295 7.93259 29.7148L8.3703 27.7612L9.1714 24.6289C9.24921 24.3247 9.5233 24.1119 9.83733 24.1119C10.2959 24.1119 10.6259 24.5524 10.497 24.9925L9.01102 30.0642C8.86636 30.558 8.41347 30.8972 7.89897 30.8972Z"
                          fill="white"
                        />
                        <path
                          d="M12.3944 30.8972C12.0284 30.8972 11.7317 30.6005 11.7317 30.2346V24.7746C11.7317 24.4086 12.0284 24.1119 12.3944 24.1119C12.7603 24.1119 13.057 24.4086 13.057 24.7746V30.2346C13.057 30.6005 12.7603 30.8972 12.3944 30.8972Z"
                          fill="white"
                        />
                        <path
                          d="M15.658 30.8972V29.6792H16.568C17.0005 29.6792 17.3691 29.6046 17.674 29.4552C17.982 29.3028 18.2169 29.0632 18.3787 28.7366C18.5405 28.4099 18.6214 27.9821 18.6214 27.4532C18.6214 26.9181 18.5405 26.4935 18.3787 26.1792C18.22 25.865 17.9883 25.641 17.6834 25.5072C17.3785 25.3703 17.0051 25.3019 16.5634 25.3019H15.6207V24.1119H16.6987C17.3738 24.1119 17.9556 24.2348 18.444 24.4806C18.9356 24.7263 19.3136 25.095 19.578 25.5866C19.8456 26.0781 19.9794 26.6957 19.9794 27.4392C19.9794 28.1797 19.8409 28.8066 19.564 29.3199C19.2871 29.8332 18.9045 30.2252 18.416 30.4959C17.9276 30.7635 17.3645 30.8972 16.7267 30.8972H15.658ZM14.6034 30.8972V24.1119H15.9147V30.8972H14.6034Z"
                          fill="white"
                        />
                        <path
                          d="M21.152 30.8972V24.1119H24.6987C25.0286 24.1119 25.296 24.3793 25.296 24.7092C25.296 25.0391 25.0286 25.3066 24.6987 25.3066H21.9827L22.44 24.8866V27.1172L21.9827 26.8139H24.414C24.7413 26.8139 25.0067 27.0792 25.0067 27.4066C25.0067 27.7339 24.7413 27.9992 24.414 27.9992H22.0947L22.44 27.6772V30.1179L21.9827 29.6932H24.7593C25.0918 29.6932 25.3613 29.9628 25.3613 30.2952C25.3613 30.6277 25.0918 30.8972 24.7593 30.8972H21.152Z"
                          fill="white"
                        />
                        <path
                          d="M29.2822 31.0372C28.7222 31.0372 28.2136 30.9003 27.7562 30.6266C27.2989 30.3528 26.9349 29.9499 26.6642 29.4179C26.3936 28.8859 26.2582 28.2341 26.2582 27.4626C26.2582 26.7159 26.3873 26.0828 26.6456 25.5632C26.9069 25.0437 27.2647 24.6501 27.7189 24.3826C28.1731 24.1119 28.6958 23.9766 29.2869 23.9766C29.8656 23.9766 30.382 24.1119 30.8362 24.3826C31.2936 24.6501 31.6544 25.0437 31.9189 25.5632C32.1864 26.0828 32.3202 26.7159 32.3202 27.4626C32.3202 28.2341 32.188 28.8859 31.9236 29.4179C31.6591 29.9499 31.2982 30.3528 30.8409 30.6266C30.3867 30.9003 29.8671 31.0372 29.2822 31.0372ZM29.2822 29.8379C29.612 29.8379 29.9044 29.7539 30.1596 29.5859C30.4147 29.4148 30.6153 29.155 30.7616 28.8066C30.9109 28.4581 30.9856 28.0148 30.9856 27.4766C30.9856 26.9632 30.9124 26.537 30.7662 26.1979C30.62 25.8557 30.4178 25.6006 30.1596 25.4326C29.9044 25.2615 29.6136 25.1759 29.2869 25.1759C28.9758 25.1759 28.6911 25.2615 28.4329 25.4326C28.1778 25.6006 27.974 25.8557 27.8216 26.1979C27.6691 26.537 27.5929 26.9632 27.5929 27.4766C27.5929 27.881 27.6364 28.2326 27.7236 28.5312C27.8138 28.8268 27.9351 29.0726 28.0876 29.2686C28.2431 29.4615 28.422 29.6046 28.6242 29.6979C28.8296 29.7912 29.0489 29.8379 29.2822 29.8379Z"
                          fill="white"
                        />
                        <path
                          d="M32.8125 35.4375H7.875V36.75H32.8125C33.5344 36.75 34.125 36.1594 34.125 35.4375V34.125C34.125 34.8469 33.5344 35.4375 32.8125 35.4375Z"
                          fill="#CAD1D8"
                        />
                      </svg>
                    </div>
                  ) : (
                    <div>
                      <Image
                        src="/icons/pdfFrame.svg"
                        width="100%"
                        height="100%"
                        alt="pdfImage"
                      />
                    </div>
                  )
                ) : null}
              </div>
            </div>
            <div className="w-full flex flex-col">
              {
                // uploading.map((uploadState: boolean, index) =>
                //   uploadState ? (
                //     <div className="w-full laptop:w-8/12 desktop:w-8/12 tablet:w-8/12 plasma:w-8/12">
                //       <div className="w-full">
                //         <div className="font-bold text-base w-3/4 overflow-x-auto whitespace-nowrap scrollbar-none">
                //           <span className="inline-block truncate max-w-[50%]">
                //             Uploading{" "}
                //             {fileName[index].split(".")[0].slice(0, 8)}...
                //             {fileName[index].split(".")[1]}
                //           </span>
                //         </div>
                //         <div className="space-y-2">
                //           <div className="flex gap-x-2 text-sm text-black500">
                //             <div className="self-center text-[#4856DD]">
                //               {`${progress[index]}% (${alreadyUploaded[index]} of ${fileSize[index]})`}
                //             </div>
                //             <div className="w-1 h-1 self-center rounded-full bg-black500" />

                //             {progress[index] === 100 ? (
                //               <div className="self-center text-green500">
                //                 Completed
                //               </div>
                //             ) : (
                //               <div className="self-center">{`${timeLeft[index]} sec left...`}</div>
                //             )}
                //           </div>
                //           <div className="w-full">
                //             <div className="h-1 w-full rounded-lg bg-[#EDEEFC]">
                //               <div
                //                 className={`h-full bg-[#4856DD]  rounded-lg`}
                //                 style={{ width: `${progress[index]}%` }}
                //               />
                //             </div>
                //           </div>
                //         </div>
                //       </div>
                //     </div>
                //   ) : (
                //     <div className="w-3/6 ">
                //       <div className="font-bold text-base w-[10px] overflow-x-hidden">
                //         {fileName[index].split(".")[0].slice(0, 8)}...
                //         {fileName[index].split(".")[1]}
                //       </div>
                //       <div className="flex gap-x-2 text-sm text-black500">
                //         <div className="self-center">{type}</div>
                //         <div className="w-1 h-1 self-center rounded-full bg-black500" />
                //         <div className="self-center">{fileSize[index]}</div>
                //       </div>
                //     </div>
                //   )
                // )

                uploading ? (
                  <div className="w-full laptop:w-8/12 desktop:w-8/12 tablet:w-8/12 plasma:w-8/12">
                    <div className="w-full">
                      <div className="font-bold text-base w-3/4 overflow-x-auto whitespace-nowrap scrollbar-none">
                        <span className="inline-block truncate max-w-[50%]">
                          Uploading {fileName.split(".")[0].slice(0, 8)}...
                          {fileName.split(".")[1]}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex gap-x-2 text-sm text-black500">
                          <div className="self-center text-[#4856DD]">
                            {`${progress}% (${alreadyUploaded} of ${fileSize})`}
                          </div>
                          <div className="w-1 h-1 self-center rounded-full bg-black500" />

                          {progress === 100 ? (
                            <div className="self-center text-green500">
                              Completed
                            </div>
                          ) : (
                            <div className="self-center">{`${timeLeft} sec left...`}</div>
                          )}
                        </div>
                        <div className="w-full">
                          <div className="h-1 w-full rounded-lg bg-[#EDEEFC]">
                            <div
                              className={`h-full bg-[#4856DD]  rounded-lg`}
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="w-3/6 ">
                    <div className="font-bold text-base w-[10px] overflow-x-hidden">
                      {fileName.split(".")[0].slice(0, 8)}...
                      {fileName.split(".")[1]}
                    </div>
                    <div className="flex gap-x-2 text-sm text-black500">
                      <div className="self-center">{type}</div>
                      <div className="w-1 h-1 self-center rounded-full bg-black500" />
                      <div className="self-center">{fileSize}</div>
                    </div>
                  </div>
                )
              }
            </div>
          </div>
          <div>
            <div className="w-full flex place-content-center self-center">
              {uploading ? (
                <div className="cursor-pointer">
                  {showCancelButton ? (
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 32 32"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        width="32"
                        height="32"
                        rx="5.33333"
                        fill="#FFEBEE"
                      />
                      <path
                        d="M16.0007 22.6668C19.6673 22.6668 22.6673 19.6668 22.6673 16.0002C22.6673 12.3335 19.6673 9.3335 16.0007 9.3335C12.334 9.3335 9.33398 12.3335 9.33398 16.0002C9.33398 19.6668 12.334 22.6668 16.0007 22.6668Z"
                        stroke="#FF352D"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M14.1133 17.8866L17.8866 14.1133"
                        stroke="#FF352D"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M17.8866 17.8866L14.1133 14.1133"
                        stroke="#FF352D"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    ""
                  )}
                </div>
              ) : (
                <div className="w-[244px] flex gap-x-4 phone:w-full phone:gap-x-2">
                  <input
                    type="file"
                    ref={fileInputRef}
                    style={{ display: "none" }}
                    onChange={handleFileChange}
                  />

                  <div
                    tabIndex={0}
                    role="button"
                    onKeyDown={handleClick}
                    onClick={handleClick}
                    className="w-full h-[40px] px-8 text-blue500 flex flex-row-reverse text-sm gap-x-1 place-content-center border border-blue500  rounded-lg py-3 px-2"
                  >
                    <div className="flex place-content-center gap-x-2">
                      <div className="w-full self-center text-blue500">
                        <span className="text-[#4856DD]">Replace</span>
                      </div>
                      <div className="self-center">
                        <svg
                          width="17"
                          height="17"
                          viewBox="0 0 17 17"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M7.83334 13.8334C11.1471 13.8334 13.8333 11.1471 13.8333 7.83337C13.8333 4.51967 11.1471 1.83337 7.83334 1.83337C4.51963 1.83337 1.83334 4.51967 1.83334 7.83337C1.83334 11.1471 4.51963 13.8334 7.83334 13.8334Z"
                            stroke="#4856DD"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M13.12 14.2932C13.4733 15.3599 14.28 15.4666 14.9 14.5332C15.4666 13.6799 15.0933 12.9799 14.0666 12.9799C13.3066 12.9732 12.88 13.5666 13.12 14.2932Z"
                            stroke="#4856DD"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className={required ? "hidden" : "h-[40px] border"} />
                  <div
                    tabIndex={0}
                    role="button"
                    onKeyDown={handleDelete}
                    onClick={handleDelete}
                    className={
                      required
                        ? "hidden"
                        : "w-full h-[40px] px-8 text-red500 flex text-sm gap-x-1 place-content-center border border-red500  rounded-lg py-3 px-2"
                    }
                  >
                    <div className="flex place-content-center gap-x-2">
                      <div className="self-center">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M14 3.98665C11.78 3.76665 9.54667 3.65332 7.32 3.65332C6 3.65332 4.68 3.71999 3.36 3.85332L2 3.98665"
                            stroke="#FF2728"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M5.66602 3.31337L5.81268 2.44004C5.91935 1.80671 5.99935 1.33337 7.12602 1.33337H8.87268C9.99935 1.33337 10.086 1.83337 10.186 2.44671L10.3327 3.31337"
                            stroke="#FF2728"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M12.5669 6.09338L12.1336 12.8067C12.0603 13.8534 12.0003 14.6667 10.1403 14.6667H5.86026C4.00026 14.6667 3.94026 13.8534 3.86693 12.8067L3.43359 6.09338"
                            stroke="#FF2728"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M6.88672 11H9.10672"
                            stroke="#FF2728"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M6.33398 8.33337H9.66732"
                            stroke="#FF2728"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <div className="w-full self-center text-blue500">
                        <span className="text-red500">Remove</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SelectedFileForCourseLibrary;
