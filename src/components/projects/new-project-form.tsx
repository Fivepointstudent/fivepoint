"use client";

import { useState } from "react";
import { Upload } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input, Select, Textarea } from "@/components/ui/form";
import { AP_COURSES, AP_SUBJECTS, OTHER_COURSE } from "@/lib/courses";

/** Stage 1: form UI. Stage 3 saves the project; Stage 4 sends the rubric to the Rubric Decoder. */
export function NewProjectForm() {
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setNotice("Saving projects is coming in the next stage. Your form looks good!");
      }}
    >
      <Card className="space-y-5 p-5 sm:p-6">
        <Field label="Project name" htmlFor="title">
          <Input id="title" name="title" required placeholder="e.g. AP Research Academic Paper" />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="AP course" htmlFor="course">
            <Select id="course" name="course" required defaultValue="">
              <option value="" disabled>
                Select a course
              </option>
              {AP_SUBJECTS.map((subject) => (
                <optgroup key={subject} label={subject}>
                  {AP_COURSES.filter((c) => c.subject === subject).map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </optgroup>
              ))}
              <option value={OTHER_COURSE.id}>{OTHER_COURSE.name}</option>
            </Select>
          </Field>
          <Field label="Due date (optional)" htmlFor="due">
            <Input id="due" name="due" type="date" />
          </Field>
        </div>

        <Field
          label="Assignment instructions or rubric"
          htmlFor="rubric"
          hint="Paste the text from your teacher, or upload the file below."
        >
          <Textarea id="rubric" name="rubric" rows={7} placeholder="Paste instructions or rubric here…" />
        </Field>

        <div>
          <label
            htmlFor="file"
            className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-dashed border-line bg-canvas px-4 py-6 text-center hover:border-teal"
          >
            <Upload className="size-5 text-teal" aria-hidden />
            <span className="text-sm font-medium text-navy">Upload a rubric file</span>
            <span className="text-xs text-muted">PDF, DOCX, TXT, or image · up to 10 MB</span>
          </label>
          <input id="file" name="file" type="file" className="sr-only" accept=".pdf,.docx,.txt,image/*" />
        </div>
      </Card>

      <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <ButtonLink href="/projects" variant="secondary">
          Cancel
        </ButtonLink>
        <Button type="submit">Create project</Button>
      </div>
      <p role="status" aria-live="polite" className="mt-4 text-sm">
        {notice && <span className="block rounded-lg bg-teal-soft px-3 py-2 text-teal">{notice}</span>}
      </p>
    </form>
  );
}
