import { useEffect, useState } from "react";
// import axios from "axios";
// import { Document, Page } from 'react-pdf/dist/esm/entry.webpack5';
// import pdfFile from 'https://www.researchgate.net/profile/Malik-Behlol/publication/49591973_Concept_of_Learning/links/54e692bc0cf277664ff620bd/Concept-of-Learning.pdf';

import styles from "./DocumentPage.module.css";
// import { appURL } from "../../services/connection";
// import { Document, Page, pdfjs } from "react-pdf";

type DocumentProps = {
  learningObjectId: string;
  userToken: string;
};
type ContentType = {
  sub_heading: string;
  body: string;
  content_url: string;
};

function DocumentPage(props: DocumentProps): JSX.Element {
  const { learningObjectId, userToken } = props;
  const [documentList] = useState([]);

  console.log(userToken);

  // Set up the worker for PDF.js
  // pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

  const getDocument = () => {
    // axios
    //   .get(`${appURL}/learning_content/${learningObjectId}`, {
    //     headers: {
    //       Authorization: `Token ${userToken}`,
    //     },
    //   })
    //   .then((res) => {
    //     console.log("res", res.data);
    //     console.log("url", res.data.content.content_url);
    //     // setDocumentList(res.data.content.content_url);
    //     setDocumentList(res.data.content);
    //     console.log("DOCUMENT TESTING...", documentList);
    //   })
    //   .catch((err) => {
    //     console.log(err);
    //   });
  };

  console.log("ducumentlist", documentList);

  useEffect(() => {
    getDocument();
  }, [learningObjectId]);

  return (
    <div className={styles.frame}>
      {documentList.length > 0
        ? documentList.map((content: ContentType, key) => {
            const objectiveIndex = key;
            return (
              // <div key={objectiveIndex + 1}>
              //   <Document file={content.content_url}>
              //     <Page
              //       pageNumber={1}
              //       renderTextLayer={false}
              //       renderInteractiveForms={false}
              //     />
              //   </Document>
              // </div>
              <div>
                <div
                  className="w-full h-3 font-bold text-2xl text-crest-black"
                  key={objectiveIndex + 1}
                >
                  {content.sub_heading}
                  {/* {content.sub_heading} */}
                </div>
                <div style={{ margin: "0em 1.5em" }}>
                  <p className="w-full h-auto text-crest-black">
                    {content.body}
                  </p>
                </div>
              </div>
            );
          })
        : null}
    </div>
  );
}
export default DocumentPage;
