import AWS from 'aws-sdk';

const S3 = new AWS.S3();

export const getPresignedUrl = async (event) => {
  const { fileName, fileType } = JSON.parse(event.body);

  const params = {
    Bucket: "presignedurl2704",
    Key: fileName,
    ContentType: fileType,
    Expires: 60, // seconds
  };

  try {
    const uploadURL = await S3.getSignedUrlPromise("putObject", params);

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*", // CORS
      },
      body: JSON.stringify({ uploadURL }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    };
  }
};
