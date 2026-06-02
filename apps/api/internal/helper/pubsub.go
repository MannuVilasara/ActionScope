package helper

import (
	"sync"
)

type PubSub struct {
	lock        sync.RWMutex
	connections map[string][]chan []byte
}

var GlobalPubSub = &PubSub{
	connections: make(map[string][]chan []byte),
}

func (ps *PubSub) Subscribe(runID string) chan []byte {
	ps.lock.Lock()
	defer ps.lock.Unlock()

	ch := make(chan []byte, 10)

	ps.connections[runID] = append(ps.connections[runID], ch)
	return ch
}

func (ps *PubSub) Unsubscribe(runID string, ch chan []byte) {
	ps.lock.Lock()
	defer ps.lock.Unlock()

	channels := ps.connections[runID]
	for i, c := range channels {
		if c == ch {
			close(c)
			ps.connections[runID] = append(channels[:i], channels[i+1:]...)
			break
		}
	}
}

func (ps *PubSub) Publish(runID string, data []byte) {
	ps.lock.RLock()
	defer ps.lock.RUnlock()

	for _, ch := range ps.connections[runID] {
		select {
		case ch <- data:
		default:
		}
	}
}
