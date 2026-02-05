import { S3 } from '@aws-sdk/client-s3';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

const envLocalPath = path.resolve(process.cwd(), '.env.local');
if (fs.existsSync(envLocalPath)) {
	dotenv.config({ path: envLocalPath });
} else {
	dotenv.config();
}

const useLocalImageManager = process.env.USE_LOCAL_IMAGE_MANAGER === 'true';

export const uploadFile = async (file: File) => {
	if (useLocalImageManager) {
		const localImagePath = path.resolve(process.cwd(), 'public', 'images', file.name);
		const arrayBuffer = await file.arrayBuffer();
		fs.writeFileSync(localImagePath, Buffer.from(arrayBuffer));
		return;
	}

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
};

export const getFileUrl = (fileKey: string) => {
	if (useLocalImageManager) {
		return `/images/local/${fileKey}`;
	}

	return `${process.env.AWS_BUCKET_URL}/${fileKey}`;
};
