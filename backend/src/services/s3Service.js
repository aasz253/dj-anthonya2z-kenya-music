// Storage abstraction: prefer Cloudinary when configured, else AWS S3
let useCloudinary = false;
let cloudinary;
try {
  cloudinary = require('cloudinary').v2;
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (cloudName && apiKey && apiSecret) {
    cloudinary.config({ cloud_name: cloudName, api_key: apiKey, api_secret: apiSecret });
    useCloudinary = true;
  }
} catch (e) {
  // ignore, fallback to AWS S3
}

const { S3Client, GetObjectCommand, PutObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
const s3 = new S3Client({ region: process.env.AWS_REGION || 'us-east-1' });

async function getSignedUrlForKey(bucket, key, expiresIn = 900) {
  if (useCloudinary) {
    // Cloudinary: generate a time-bound signed URL if possible
    try {
      const expiresAt = Math.floor(Date.now() / 1000) + expiresIn;
      const url = cloudinary.url(key, {
        resource_type: 'video',
        sign_url: true,
        expires_at: expiresAt,
        secure: true,
        type: 'upload'
      });
      return url;
    } catch (e) {
      // fallback to AWS-style URL if Cloudinary URL generation fails
    }
  }
  const command = new GetObjectCommand({ Bucket: bucket, Key: key });
  const url = await getSignedUrl(s3, command, { expiresIn });
  return url;
}

async function uploadObject(bucket, key, body, mimeType) {
  if (useCloudinary) {
    const Readable = require('stream').Readable;
    const stream = new Readable();
    stream._read = () => {};
    stream.push(body);
    stream.push(null);
    return new Promise((resolve, reject) => {
      const cloudStream = cloudinary.uploader.upload_stream({ resource_type: 'video', public_id: key }, (err, result) => {
        if (err) return reject(err);
        resolve(result.secure_url);
      });
      stream.pipe(cloudStream);
    });
  }
  const cmd = new PutObjectCommand({ Bucket: bucket, Key: key, Body: body, ContentType: mimeType });
  await s3.send(cmd);
  return `https://${bucket}.s3.amazonaws.com/${key}`;
}

module.exports = { getSignedUrlForKey, uploadObject };
