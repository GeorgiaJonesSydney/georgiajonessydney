import { UploadIcon } from "@sanity/icons/Upload";
import { Button, Flex, Stack, Text } from "@sanity/ui";
import { useRef, useState, type ChangeEvent } from "react";
import { insert, setIfMissing, useClient, type ArrayOfObjectsInputProps } from "sanity";

const batchSize = 5;

const uniqueKey = () => crypto.randomUUID().replaceAll("-", "").slice(0, 12);

export function BatchPhotoUpload(props: ArrayOfObjectsInputProps) {
  const client = useClient({ apiVersion: "2025-02-19" });
  const fileInput = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [failed, setFailed] = useState<string[]>([]);

  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (files.length === 0) return;

    setFailed([]);
    setProgress({ done: 0, total: files.length });
    props.onChange(setIfMissing([]));

    for (let start = 0; start < files.length; start += batchSize) {
      const batch = files.slice(start, start + batchSize);
      const results = await Promise.allSettled(
        batch.map((file) => client.assets.upload("image", file, { filename: file.name })),
      );
      const photos = results.flatMap((result) =>
        result.status === "fulfilled"
          ? [{ _type: "photo", _key: uniqueKey(), asset: { _type: "reference", _ref: result.value._id } }]
          : [],
      );
      const failures = batch.filter((_, i) => results[i].status === "rejected").map((file) => file.name);
      if (photos.length > 0) props.onChange(insert(photos, "after", [-1]));
      if (failures.length > 0) setFailed((names) => [...names, ...failures]);
      setProgress({ done: Math.min(start + batchSize, files.length), total: files.length });
    }

    setProgress(null);
  }

  return (
    <Stack gap={4}>
      <Flex align="center" gap={3}>
        <Button
          icon={UploadIcon}
          text="Upload several photos"
          disabled={progress !== null || props.readOnly}
          onClick={() => fileInput.current?.click()}
        />
        {progress ? (
          <Text size={1} muted>
            Uploading {progress.done} / {progress.total}…
          </Text>
        ) : null}
      </Flex>
      {failed.length > 0 ? <Text size={1}>These did not upload, please try them again: {failed.join(", ")}</Text> : null}
      {props.renderDefault(props)}
      <input ref={fileInput} type="file" accept="image/*" multiple hidden onChange={upload} />
    </Stack>
  );
}
