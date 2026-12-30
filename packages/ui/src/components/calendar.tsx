"use client";

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowDownIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button, buttonVariants } from "@website/ui/components/button";
import { cn } from "@website/ui/lib/utils";
import * as React from "react";
import { DayPicker, getDefaultClassNames } from "react-day-picker";
import type { DayButton, Locale } from "react-day-picker";

type DayPickerComponents = NonNullable<
  React.ComponentProps<typeof DayPicker>["components"]
>;

const CalendarLocaleContext = React.createContext<Partial<Locale> | undefined>(
  undefined
);

const CalendarDayButton = ({
  className,
  day,
  modifiers,
  locale,
  ...props
}: React.ComponentProps<typeof DayButton> & {
  locale?: Partial<Locale> | undefined;
}) => {
  const defaultClassNames = getDefaultClassNames();
  const focused = modifiers["focused"] === true;
  const ref = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (focused) {
      ref.current?.focus();
    }
  }, [focused]);

  return (
    <Button
      variant="ghost"
      size="icon"
      data-day={day.date.toLocaleDateString(locale?.code)}
      data-selected-single={
        modifiers["selected"] === true &&
        modifiers["range_start"] !== true &&
        modifiers["range_end"] !== true &&
        modifiers["range_middle"] !== true
      }
      data-range-start={modifiers["range_start"]}
      data-range-end={modifiers["range_end"]}
      data-range-middle={modifiers["range_middle"]}
      className={cn(
        "group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-ring/50 data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-middle=true]:bg-muted data-[range-middle=true]:text-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground dark:hover:text-foreground relative isolate z-10 flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 border-0 leading-none font-normal group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-[3px] data-[range-end=true]:rounded-(--cell-radius) data-[range-end=true]:rounded-r-(--cell-radius) data-[range-middle=true]:rounded-md data-[range-start=true]:rounded-(--cell-radius) data-[range-start=true]:rounded-l-(--cell-radius) [&>span]:text-xs [&>span]:opacity-70",
        defaultClassNames.day,
        className
      )}
      {...props}
    />
  );
};

const CalendarRoot: NonNullable<DayPickerComponents["Root"]> = ({
  className,
  rootRef,
  ...props
}) => (
  <div
    data-slot="calendar"
    ref={rootRef}
    className={cn(className)}
    {...props}
  />
);

const CalendarChevron: NonNullable<DayPickerComponents["Chevron"]> = ({
  className,
  orientation,
  ...props
}) => {
  let icon = ArrowDownIcon;
  if (orientation === "left") {
    icon = ArrowLeftIcon;
  } else if (orientation === "right") {
    icon = ArrowRightIcon;
  }

  return (
    <HugeiconsIcon
      icon={icon}
      strokeWidth={2}
      className={cn("size-4", className)}
      {...props}
    />
  );
};

const CalendarDayButtonWithLocale: NonNullable<
  DayPickerComponents["DayButton"]
> = (props) => {
  const locale = React.useContext(CalendarLocaleContext);
  return <CalendarDayButton locale={locale} {...props} />;
};

const CalendarWeekNumber: NonNullable<DayPickerComponents["WeekNumber"]> = ({
  children,
  ...props
}) => (
  <td {...props}>
    <div className="flex size-(--cell-size) items-center justify-center text-center">
      {children}
    </div>
  </td>
);

const DEFAULT_CALENDAR_COMPONENTS: DayPickerComponents = {
  Root: CalendarRoot,
  Chevron: CalendarChevron,
  DayButton: CalendarDayButtonWithLocale,
  WeekNumber: CalendarWeekNumber,
};

// React Compiler skips a component that holds a String.raw with a backslash.
const RTL_CHEVRONS = [
  String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
  String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
];

const Calendar = ({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  locale,
  formatters,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"];
}) => {
  const defaultClassNames = getDefaultClassNames();
  const calendarComponents = React.useMemo(
    () => ({ ...DEFAULT_CALENDAR_COMPONENTS, ...components }),
    [components]
  );

  return (
    <CalendarLocaleContext.Provider value={locale}>
      <DayPicker
        showOutsideDays={showOutsideDays}
        className={cn(
          "group/calendar bg-background p-2 [--cell-size:--spacing(7)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent",
          RTL_CHEVRONS,
          className
        )}
        captionLayout={captionLayout}
        locale={locale}
        formatters={{
          formatMonthDropdown: (date) =>
            date.toLocaleString(locale?.code, { month: "short" }),
          ...formatters,
        }}
        classNames={{
          root: cn("w-fit", defaultClassNames.root),
          months: cn(
            "relative flex flex-col gap-4 md:flex-row",
            defaultClassNames.months
          ),
          month: cn("flex w-full flex-col gap-4", defaultClassNames.month),
          nav: cn(
            "absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1",
            defaultClassNames.nav
          ),
          button_previous: cn(
            buttonVariants({ variant: buttonVariant }),
            "size-(--cell-size) p-0 select-none aria-disabled:opacity-50",
            defaultClassNames.button_previous
          ),
          button_next: cn(
            buttonVariants({ variant: buttonVariant }),
            "size-(--cell-size) p-0 select-none aria-disabled:opacity-50",
            defaultClassNames.button_next
          ),
          month_caption: cn(
            "flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)",
            defaultClassNames.month_caption
          ),
          dropdowns: cn(
            "flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium",
            defaultClassNames.dropdowns
          ),
          dropdown_root: cn(
            "relative rounded-(--cell-radius)",
            defaultClassNames.dropdown_root
          ),
          dropdown: cn(
            "bg-popover absolute inset-0 opacity-0",
            defaultClassNames.dropdown
          ),
          caption_label: cn(
            "font-medium select-none",
            captionLayout === "label"
              ? "text-sm"
              : "[&>svg]:text-muted-foreground flex items-center gap-1 rounded-(--cell-radius) text-sm [&>svg]:size-3.5",
            defaultClassNames.caption_label
          ),
          month_grid: cn(
            "w-full border-collapse",
            defaultClassNames.month_grid
          ),
          weekdays: cn("flex", defaultClassNames.weekdays),
          weekday: cn(
            "text-muted-foreground flex-1 rounded-(--cell-radius) text-[0.8rem] font-normal select-none",
            defaultClassNames.weekday
          ),
          week: cn("mt-2 flex w-full", defaultClassNames.week),
          week_number_header: cn(
            "w-(--cell-size) select-none",
            defaultClassNames.week_number_header
          ),
          week_number: cn(
            "text-muted-foreground text-[0.8rem] select-none",
            defaultClassNames.week_number
          ),
          day: cn(
            "group/day relative aspect-square h-full w-full rounded-(--cell-radius) p-0 text-center select-none [&:last-child[data-selected=true]_button]:rounded-r-(--cell-radius)",
            props.showWeekNumber === true
              ? "[&:nth-child(2)[data-selected=true]_button]:rounded-l-(--cell-radius)"
              : "[&:first-child[data-selected=true]_button]:rounded-l-(--cell-radius)",
            defaultClassNames.day
          ),
          range_start: cn(
            "bg-muted after:bg-muted relative isolate z-0 rounded-l-(--cell-radius) after:absolute after:inset-y-0 after:right-0 after:w-4",
            defaultClassNames.range_start
          ),
          range_middle: cn("rounded-md", defaultClassNames.range_middle),
          range_end: cn(
            "bg-muted after:bg-muted relative isolate z-0 rounded-r-(--cell-radius) after:absolute after:inset-y-0 after:left-0 after:w-4",
            defaultClassNames.range_end
          ),
          today: cn(
            "bg-muted text-foreground rounded-(--cell-radius) data-[selected=true]:rounded-md",
            defaultClassNames.today
          ),
          outside: cn(
            "text-muted-foreground aria-selected:text-muted-foreground",
            defaultClassNames.outside
          ),
          disabled: cn(
            "text-muted-foreground opacity-50",
            defaultClassNames.disabled
          ),
          hidden: cn("invisible", defaultClassNames.hidden),
          ...classNames,
        }}
        components={calendarComponents}
        {...props}
      />
    </CalendarLocaleContext.Provider>
  );
};

export { Calendar, CalendarDayButton };
