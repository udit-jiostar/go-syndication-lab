package main

import "testing"

func TestLabel(t *testing.T) {
	got, err := label("Green Comet")
	if err != nil || got != "Now showing: Green Comet" {
		t.Errorf("label with title = %q, %v; want Now showing: Green Comet and no error", got, err)
	}

	got, err = label("")
	if err == nil || got != "" {
		t.Errorf("label with empty title = %q, %v; want empty text and an error", got, err)
	}
}
