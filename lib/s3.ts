const { S3 } = require('@aws-sdk/client-s3');
const path = require('path');
const fs = require('fs');

const envLocalPath = path.resolve(process.cwd(), '.env.local');
if (fs.existsSync(envLocalPath)) {
  require('dotenv').config({ path: envLocalPath });
} else {
  require('dotenv').config();
}

export const uploadFile = async (file: File) => {
    const s3 = new S3({
        region: process.env.AWS_REGION,
    });

    const bufferedImage = await file.arrayBuffer();

    s3.putObject({
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: file.name,
        Body: Buffer.from(bufferedImage),
        ContentType: file.type,
    });
}

export const getFileUrl = (fileKey: String) => {
    return `${process.env.AWS_BUCKET_URL}/${fileKey}`;
}
